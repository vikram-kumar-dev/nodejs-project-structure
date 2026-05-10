import MESSAGES from "../../shared/constants/messages.constant.js";
import HTTP_CODE from "../../shared/constants/http-code.constant.js";
import {
  RegisterDto,
  LoginDto,
  RefreshTokenDto,
  VerifyEmailDto,
  ForgotPasswordDto,
  ProfileUpdateDto,
  LogoutDto,
} from "../dto/auth.dto.js";
import {
  successResponse,
  errorResponse,
} from "../../shared/helpers/response.helper.js";
import authService from "../services/auth.service.js";
import logger from "../../infrastructure/monitoring/logger/logger.js";
import AuthPresenter from "../presenters/auth.presenter.js";

export const registerController = async (req, res) => {
  try {
    const registerDto = new RegisterDto(req.body);
    const user = await authService.register(registerDto);
    if (!user.user) {
      return errorResponse(
        res,
        MESSAGES.REGISTER_FAILED,
        null,
        HTTP_CODE.BAD_REQUEST,
      );
    }
    logger.info("User registered successfully: %o", { email: user.user.email });

    const presenterResponse = AuthPresenter.registerSuccess(
      user.user,
      user.accessToken,
      user.refreshToken,
    );
    return successResponse(
      res,
      MESSAGES.REGISTER_SUCCESS,
      presenterResponse.response,
      HTTP_CODE.CREATED,
    );
  } catch (error) {
    logger.error("Registration error: %o", error);
    errorResponse(res, error.message, error, HTTP_CODE.INTERNAL_SERVER_ERROR);
  }
};

export const loginController = async (req, res) => {
  try {
    const loginDto = new LoginDto(req.body);
    const user = await authService.login(loginDto);
    if (!user.user) {
      return errorResponse(
        res,
        MESSAGES.LOGIN_FAILED,
        null,
        HTTP_CODE.BAD_REQUEST,
      );
    }
    logger.info("User logged in successfully: %o", { email: user.user.email });

    const presenterResponse = AuthPresenter.loginSuccess(
      user.user,
      user.accessToken,
      user.refreshToken,
    );
    return successResponse(
      res,
      MESSAGES.LOGIN_SUCCESS,
      presenterResponse.response,
      HTTP_CODE.OK,
    );
  } catch (error) {
    logger.error("Login error: %o", error);
    errorResponse(res, error.message, error, HTTP_CODE.INTERNAL_SERVER_ERROR);
  }
};

export const refreshTokenController = async (req, res) => {
  try {
    const refreshTokenDto = new RefreshTokenDto(req.body);
    const user = await authService.refreshToken(refreshTokenDto);
    if (!user.user) {
      return errorResponse(
        res,
        MESSAGES.REFRESH_TOKEN_FAILED,
        null,
        HTTP_CODE.BAD_REQUEST,
      );
    }
    logger.info("Refresh token successful for user: %o", {
      email: user.user.email,
    });

    const presenterResponse = AuthPresenter.refreshTokenSuccess(
      user.user,
      user.accessToken,
      user.refreshToken,
    );
    return successResponse(
      res,
      MESSAGES.REFRESH_TOKEN_SUCCESS,
      presenterResponse.response,
      HTTP_CODE.OK,
    );
  } catch (error) {
    logger.error("Refresh token error: %o", error);
    errorResponse(res, error.message, error, HTTP_CODE.INTERNAL_SERVER_ERROR);
  }
};

export const verifyEmailController = async (req, res) => {
  try {
    const verifyEmailDto = new VerifyEmailDto(req.query);
    const user = await authService.verifyEmail(verifyEmailDto);
    if (!user) {
      return errorResponse(
        res,
        MESSAGES.VERIFY_EMAIL_FAILED,
        null,
        HTTP_CODE.BAD_REQUEST,
      );
    }
    logger.info("Email verified successfully for user: %o", {
      email: user.email,
    });

    const presenterResponse = AuthPresenter.verifyEmailSuccess(user);
    return successResponse(
      res,
      MESSAGES.VERIFY_EMAIL_SUCCESS,
      presenterResponse.response,
      HTTP_CODE.OK,
    );
  } catch (error) {
    logger.error("Email verification error: %o", error);
    errorResponse(res, error.message, error, HTTP_CODE.INTERNAL_SERVER_ERROR);
  }
};

export const forgotPasswordController = async (req, res) => {
  try {
    const forgotPasswordDto = new ForgotPasswordDto(req.body);
    const otp = await authService.forgotPassword(forgotPasswordDto);
    if (!otp) {
      return errorResponse(
        res,
        MESSAGES.FORGOT_PASSWORD_FAILED,
        null,
        HTTP_CODE.BAD_REQUEST,
      );
    }
    logger.info("Password reset token generated for email: %o", {
      email: forgotPasswordDto.email,
    });

    const presenterResponse = AuthPresenter.forgotPasswordSuccess(otp);
    return successResponse(
      res,
      MESSAGES.FORGOT_PASSWORD_SUCCESS,
      null,
      // presenterResponse.response,
      HTTP_CODE.OK,
    );
  } catch (error) {
    logger.error("Forgot password error: %o", error);
    errorResponse(res, error.message, error, HTTP_CODE.INTERNAL_SERVER_ERROR);
  }
};

export const profileUpdateController = async (req, res) => {
  try {
    const userId = req.user.id;
    const profileData = new ProfileUpdateDto(req.body);
    const updatedUser = await authService.updateProfile(userId, profileData);
    if (!updatedUser) {
      return errorResponse(
        res,
        MESSAGES.PROFILE_UPDATE_FAILED,
        null,
        HTTP_CODE.BAD_REQUEST,
      );
    }
    logger.info("Profile updated successfully for user: %o", {
      email: updatedUser.email,
    });

    const presenterResponse = AuthPresenter.profileUpdateSuccess(updatedUser);
    return successResponse(
      res,
      MESSAGES.PROFILE_UPDATE_SUCCESS,
      presenterResponse.response,
      HTTP_CODE.OK,
    );
  } catch (error) {
    logger.error("Profile update error: %o", error);
    errorResponse(res, error.message, error, HTTP_CODE.INTERNAL_SERVER_ERROR);
  }
};

export const getUserProfileController = async (req, res) => {
  try {
    const userId = req.user.id;
    const userProfile = await authService.getUserProfile(userId);
    if (!userProfile) {
      return errorResponse(
        res,
        MESSAGES.GET_USER_PROFILE_FAILED,
        null,
        HTTP_CODE.BAD_REQUEST,
      );
    }
    logger.info("User profile retrieved successfully for user: %o", {
      email: userProfile.email,
    });

    const presenterResponse = AuthPresenter.getUserProfileSuccess(userProfile);
    return successResponse(
      res,
      MESSAGES.GET_USER_PROFILE_SUCCESS,
      presenterResponse.response,
      HTTP_CODE.OK,
    );
  } catch (error) {
    logger.error("Get user profile error: %o", error);
    errorResponse(res, error.message, error, HTTP_CODE.INTERNAL_SERVER_ERROR);
  }
};

export const logoutController = async (req, res) => {
  try {
    const logoutDto = new LogoutDto({ userId: req.user.id });
    await authService.logout(logoutDto.userId);
    logger.info("User logged out successfully: %o", {
      userId: logoutDto.userId,
    });
    return successResponse(res, MESSAGES.LOGOUT_SUCCESS, null, HTTP_CODE.OK);
  } catch (error) {
    logger.error("Logout error: %o", error);
    errorResponse(res, error.message, error, HTTP_CODE.INTERNAL_SERVER_ERROR);
  }
};
