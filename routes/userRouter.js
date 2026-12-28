import { Router } from "express";
import uploadprofilePic from "../middlewares/upload/uploadAvatar.js";
import addProfilePic from "../controllers/user/addProfilePic.js";
import getUserProfile from "../controllers/user/getUserProfile.js";
import rateLimiterMiddleware from "../middlewares/rateLimit/rateLimiter.js";
import verifyToken from "../middlewares/auth/verifyToken.js";

const userRouter = Router();

userRouter.get(
  "/profile",
  rateLimiterMiddleware({
    points: 100,
    duration: 20,
  }),
  verifyToken,
  rateLimiterMiddleware({
    points: 30,
    duration: 60,
  }),
  getUserProfile,
);
userRouter.post(
  "/upload",
  rateLimiterMiddleware({
    points: 6,
    duration: 10,
  }),
  verifyToken,
  rateLimiterMiddleware({
    points: 3,
    duration: 60,
  }),
  uploadprofilePic,
  addProfilePic,
);

export default userRouter;
