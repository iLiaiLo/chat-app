import express from "express";
import "./config/appConfig.js";
import cookieParser from "cookie-parser";
import compression from "http-compression";

import authRouter from "./routes/authRouter.js";
import userRouter from "./routes/userRouter.js";
import messageRouter from "./routes/messageRouter.js";
import usersRouter from "./routes/usersRouter.js";
import errorHandler from "./errorHandlers/errorHandler.js";
import { app, startApp } from "./init/start.js";

app.use(compression());

app.use(express.json());

app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/messages", messageRouter);
app.use("/api/users", usersRouter);

app.use(errorHandler);

startApp();
