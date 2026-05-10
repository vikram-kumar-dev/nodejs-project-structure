class RegisterDto {
  constructor(data) {
    this.name = data.name?.trim();
    this.email = data.email?.trim().toLowerCase();
    this.password = data.password;
    this.role = data.role || "USER";
  }
}

class LoginDto {
  constructor(data) {
    this.email = data.email?.trim().toLowerCase();
    this.password = data.password;
  }
}
class RefreshTokenDto {
  constructor(data) {
    this.refreshToken = data.refreshToken;
  }
}

class VerifyEmailDto {
  constructor(data) {
    this.token = data.token;
  }
}

class ForgotPasswordDto {
  constructor(data) {
    this.email = data.email?.trim().toLowerCase();
  }
}

class ProfileUpdateDto {
  constructor(data) {
    this.name = data.name?.trim();
    this.avatar = data.avatar || null;
    this.skills = this.formatSkills(data.skills);
    this.resume = data.resume || null;
    this.email = data.email?.trim().toLowerCase();
    this.phone = data.phone?.trim();
    this.location = data.location?.trim();
    this.headline = data.headline?.trim();
  }

  formatSkills(skills) {
    if (!skills) return [];
    if (Array.isArray(skills)) {
      return skills.map((skill) => skill.trim());
    }
    return skills.split(",").map((skill) => skill.trim());
  }
}

class LogoutDto {
  constructor(data) {
    this.userId = data.userId;
  }
}

export {
  RegisterDto,
  LoginDto,
  RefreshTokenDto,
  VerifyEmailDto,
  ForgotPasswordDto,
  ProfileUpdateDto,
  LogoutDto,
};
