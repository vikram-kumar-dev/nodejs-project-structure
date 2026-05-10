import MESSAGES from "../../shared/constants/messages.constant.js";
import HTTP_CODE from "../../shared/constants/http-code.constant.js";

class AuthPresenter {
  static loginSuccess(user, accessToken, refreshToken) {
    return {
      statusCode: HTTP_CODE.OK,
      response: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role || null,
        accessToken,
        refreshToken,
      },
    };
  }

  static registerSuccess(user, accessToken, refreshToken) {
    return {
      statusCode: HTTP_CODE.CREATED,
      response: {
        id: user.id,
        name: user.name,
        email: user.email,
        accessToken,
        refreshToken,
      },
    };
  }

  static refreshTokenSuccess(user, accessToken, refreshToken) {
    return {
      statusCode: HTTP_CODE.OK,
      response: {
        id: user.id,
        name: user.name,
        email: user.email,
        accessToken,
        refreshToken,
      },
    };
  }

  static forgotPasswordSuccess(otp) {
    return {
      statusCode: HTTP_CODE.OK,
      response: {
        otp: otp || null,
      },
    };
  }

  static profileUpdateSuccess(user) {
    return {
      statusCode: HTTP_CODE.OK,
      response: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        skills: user.skills,
        resume: user.resume,
        phone: user.phone,
        location: user.location,
        headline: user.headline,
      },
    };
  }

  static getUserProfileSuccess(user) {
    return {
      statusCode: HTTP_CODE.OK,
      response: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        skills: user.skills,
        resume: user.resume,
        phone: user.phone,
        location: user.location,
        headline: user.headline,
      },
    };
  }

  static error(message) {
    return {
      statusCode: HTTP_CODE.BAD_REQUEST,
      response: {
        success: false,
        message,
      },
    };
  }

  static unauthorized() {
    return {
      statusCode: HTTP_CODE.UNAUTHORIZED,
      response: {
        success: false,
        message: MESSAGES.UNAUTHORIZED,
      },
    };
  }
}

export default AuthPresenter;
