import User from "../../infrastructure/database/models/user.model.js";
import PasswordResetToken from "../../infrastructure/database/models/password-reset-token.model.js";
import bcrypt from "bcryptjs";
import config from "../../config/env.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../../shared/helpers/jwt.helper.js";
import emailQueue from "../../infrastructure/queue/email.queue.js";
import logger from "../../infrastructure/monitoring/logger/logger.js";
import { sequelize } from "../../infrastructure/database/sequelize.js";
import crypto from "crypto";
import { generateOTP } from "../../shared/helpers/otp.helper.js";
import { Op } from "sequelize";

const register = async (registerDto) => {
  const transaction = await sequelize.transaction();
  try {
    const { name, email, password, role } = registerDto;

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      throw new Error("Email is already registered");
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(
      password,
      config.PASSWORD_SALT_ROUNDS,
    );
    const newUser = await User.create(
      {
        name,
        email,
        password: hashedPassword,
        role,
      },
      { transaction },
    );

    const accessToken = generateAccessToken({
      id: newUser.id,
      email: newUser.email,
    });
    const refreshToken = generateRefreshToken({
      id: newUser.id,
    });

    /*
    Store refresh token in DATABASE
      (Assuming refreshToken column exists in users table)
   */
    await newUser.update(
      {
        refreshToken: refreshToken,
      },
      { transaction },
    );

    // Generate email verification token
    const emailVerificationToken = crypto.randomBytes(32).toString("hex");
    await newUser.update(
      {
        emailVerificationToken: emailVerificationToken,
      },
      { transaction },
    );

    await transaction.commit();

    // Add welcome email to the queue
    if (emailQueue) {
      await emailQueue.add("sendWelcomeEmail", {
        name: newUser.name,
        email: newUser.email,
      });
    }

    // add email verification job to the queue
    if (emailQueue) {
      await emailQueue.add("sendVerificationEmail", {
        name: newUser.name,
        email: newUser.email,
        token: emailVerificationToken,
      });
    }

    return { user: newUser, accessToken, refreshToken };
  } catch (error) {
    await transaction.rollback();
    logger.error("Registration error: ", error);
    throw error;
  }
};

const login = async (loginDto) => {
  try {
    const { email, password } = loginDto;

    // Find user by email
    const user = await User.findOne({ where: { email } });
    if (!user) {
      throw new Error("Invalid email or password");
    }

    // Compare passwords
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error("Invalid email or password");
    }

    const accessToken = generateAccessToken({
      id: user.id,
      email: user.email,
    });
    const refreshToken = generateRefreshToken({
      id: user.id,
    });

    // Update refresh token in DATABASE
    await user.update({
      refreshToken: refreshToken,
    });

    return { user, accessToken, refreshToken };
  } catch (error) {
    logger.error("Login error: ", error);
    throw error;
  }
};

const refreshToken = async (refreshTokenDto) => {
  try {
    const { refreshToken } = refreshTokenDto;

    // Find user by refresh token
    const user = await User.findOne({ where: { refreshToken: refreshToken } });
    if (!user) {
      throw new Error("Invalid refresh token");
    }

    const newAccessToken = generateAccessToken({
      id: user.id,
      email: user.email,
    });
    const newRefreshToken = generateRefreshToken({
      id: user.id,
    });

    // Update refresh token in DATABASE
    await user.update({
      refreshToken: newRefreshToken,
    });

    return { user, accessToken: newAccessToken, refreshToken: newRefreshToken };
  } catch (error) {
    logger.error("Refresh token error: ", error);
    throw error;
  }
};

const verifyEmail = async (verifyEmailDto) => {
  try {
    const { token } = verifyEmailDto;

    // Find user by verification token
    const user = await User.findOne({
      where: { emailVerificationToken: token },
    });
    if (!user) {
      throw new Error("Invalid or expired verification token");
    }

    // Mark email as verified and remove the token
    await user.update({
      isVerified: true,
      emailVerificationToken: null,
    });

    return user;
  } catch (error) {
    logger.error("Email verification error: ", error);
    throw error;
  }
};

const forgotPassword = async (forgotPasswordDto) => {
  try {
    const { email } = forgotPasswordDto;

    // Find user by email
    const user = await User.findOne({ where: { email } });
    if (!user) {
      throw new Error("Email not found");
    }
    const expiresAt = new Date(
      Date.now() + config.OTP_EXPIRATION_MINUTES * 60 * 1000,
    );

    // 1. Check existing valid OTP (not used + not expired)
    const existingOtp = await PasswordResetToken.findOne({
      where: {
        email,
        used: false,
        expiresAt: {
          [Op.gt]: new Date(),
        },
      },
      order: [["createdAt", "DESC"]],
    });
    if (existingOtp) {
      return existingOtp.otp;
    }

    // 2. Generate new OTP and save to database
    const otp = generateOTP(config.OTP_PASSWORD_LENGTH); // Generate OTP with configured length
    await PasswordResetToken.create({
      email,
      otp,
      expiresAt,
    });

    // Add password reset email to the queue
    if (emailQueue) {
      await emailQueue.add("sendPasswordForgotEmail", {
        name: user.name,
        email: user.email,
        otp,
      });
    }

    return otp;
  } catch (error) {
    logger.error("Forgot password error: ", error);
    throw error;
  }
};

const updateProfile = async (userId, profileData) => {
  try {
    const user = await User.findByPk(userId);
    if (!user) {
      throw new Error("User not found");
    }

    await user.update(profileData);
    return user;
  } catch (error) {
    logger.error("Profile update error: ", error);
    throw error;
  }
};

const getUserProfile = async (userId) => {
  try {
    const user = await User.findByPk(userId, {
      attributes: { exclude: ["password", "refreshToken"] },
    });
    if (!user) {
      throw new Error("User not found");
    }
    return user;
  } catch (error) {
    logger.error("Get user profile error: ", error);
    throw error;
  }
};

const logout = async (userId) => {
  try {
    const user = await User.findByPk(userId);
    if (!user) {
      throw new Error("User not found");
    }

    // Clear refresh token in DATABASE
    await user.update(
      {
        refreshToken: null,
      },
      {
        where: {
          id: userId,
        },
      },
    );
    return true;
  } catch (error) {
    logger.error("Logout error: ", error);
    throw error;
  }
};

export default {
  register,
  login,
  refreshToken,
  verifyEmail,
  forgotPassword,
  updateProfile,
  getUserProfile,
  logout,
};
