import nodemailer from "nodemailer";
import config from "../../../config/env.js";
import ejs from "ejs";
import path from "path";
import logger from "../../monitoring/logger/logger.js";

const transporter = nodemailer.createTransport({
  host: config.EMAIL_HOST,
  port: config.EMAIL_PORT,
  secure: config.EMAIL_SECURE, // true for 465, false for other ports
  auth: {
    user: config.EMAIL_USER,
    pass: config.EMAIL_PASSWORD,
  },
});

export const sendWelcomeEmail = async (name, email) => {
  try {
    const templatePath = path.join(
      process.cwd(),
      "src",
      "infrastructure",
      "external-services",
      "email",
      "templates",
      "welcome-email.ejs",
    );
    const html = await ejs.renderFile(templatePath, { name });

    const result = await transporter.sendMail({
      from: `"Your App" <${config.EMAIL_FROM_ADDRESS}>`,
      to: email,
      subject: "Welcome to Our App!",
      html,
    });
    return result;
  } catch (error) {
    logger.error(`❌ Error sending welcome email to ${email}:`, error);
    throw error; // Re-throw to let the queue handle retry logic
  }
};

export const sendVerificationEmail = async (name, email, verificationUrl) => {
  try {
    const templatePath = path.join(
      process.cwd(),
      "src",
      "infrastructure",
      "external-services",
      "email",
      "templates",
      "email-verification.ejs",
    );
    const html = await ejs.renderFile(templatePath, { name, verificationUrl });

    const result = await transporter.sendMail({
      from: `"Your App" <${config.EMAIL_FROM_ADDRESS}>`,
      to: email,
      subject: "Verify Your Email Address",
      html,
    });
    return result;
  } catch (error) {
    logger.error(`❌ Error sending verification email to ${email}:`, error);
    throw error; // Re-throw to let the queue handle retry logic
  }
};

export const sendPasswordForgotEmail = async (name, email, otp) => {
  try {
    const templatePath = path.join(
      process.cwd(),
      "src",
      "infrastructure",
      "external-services",
      "email",
      "templates",
      "password-forgot.ejs",
    );
    const html = await ejs.renderFile(templatePath, { name, email, otp });

    const result = await transporter.sendMail({
      from: `"Your App" <${config.EMAIL_FROM_ADDRESS}>`,
      to: email,
      subject: "Password Reset Request",
      html,
    });
    return result;
  } catch (error) {
    logger.error(`❌ Error sending password forgot email to ${email}:`, error);
    throw error; // Re-throw to let the queue handle retry logic
  }
};
