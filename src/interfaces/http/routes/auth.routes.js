import express from "express";
import {
  validateLogin,
  validateRegister,
  refreshTokenValidation,
  verifyEmailTokenValidation,
  forgotPasswordValidation,
  profileUpdateValidation,
} from "../../../app/validators/auth.validator.js";
import {
  registerController,
  loginController,
  refreshTokenController,
  verifyEmailController,
  forgotPasswordController,
  profileUpdateController,
  getUserProfileController,
  logoutController,
} from "../../../app/controllers/auth.controller.js";
import authMiddleware from "../../../app/middleware/auth.middleware.js";
import upload from "../../../app/middleware/upload.middleware.js";
const router = express.Router();

router.post("/register", validateRegister, registerController);
router.post("/login", validateLogin, loginController);
router.patch("/refresh-token", refreshTokenValidation, refreshTokenController);
router.get(
  "/verify-email/:token",
  verifyEmailTokenValidation,
  verifyEmailController,
);
router.post(
  "/forgot-password",
  forgotPasswordValidation,
  forgotPasswordController,
);
// router.post("/reseet-password",); pending implementation

router.put(
  "/profile-update",
  authMiddleware,
  upload.any(),
  profileUpdateValidation,
  profileUpdateController,
);

router.get("/get-user-profile", authMiddleware, getUserProfileController);
router.delete("/logout", authMiddleware, logoutController);
export default router;
