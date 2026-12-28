import { Router } from "express";
import getUsersList from "../controllers/users/getUsersList.js";
import validate from "../middlewares/validation/validate.js";
import queryToFindUsers from "../utils/zodSchemas/users.js";
import rateLimiterMiddleware from "../middlewares/rateLimit/rateLimiter.js";
import verifyToken from "../middlewares/auth/verifyToken.js";
const usersRouter = Router();

usersRouter.get(
  "/",
  rateLimiterMiddleware({
    points: 30,
    duration: 20,
  }),
  verifyToken,
  rateLimiterMiddleware({
    points: 20,
    duration: 60,
  }),
  validate({ schema: queryToFindUsers, options: ["query"] }),
  getUsersList,
);

export default usersRouter;
