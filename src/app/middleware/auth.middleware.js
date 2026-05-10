import { verifyAccessToken } from "../../shared/helpers/jwt.helper.js";
import User from "../../infrastructure/database/models/user.model.js";
import { errorResponse } from "../../shared/helpers/response.helper.js";
import logger from "../../infrastructure/monitoring/logger/logger.js";

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return errorResponse(
        res,
        "Authorization header missing or malformed",
        null,
        401,
      );
    }

    const token = authHeader.split(" ")[1];
    const decoded = verifyAccessToken(token);
    const user = await User.findByPk(decoded.id);
    if (!user) {
      return errorResponse(res, "User not found", null, 404);
    }

    req.user = user;
    next();
  } catch (error) {
    logger.error("Authentication error: %o", error);
    return errorResponse(res, "Invalid or expired token", null, 401);
  }
};

export default authMiddleware;
