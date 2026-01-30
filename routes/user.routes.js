import express from "express";
import {
  ForgotPasswordController,
  LoginUserController,
  LogoutUserContoller,
  RegisterUserController,
  ResetPasswordController,
  UpdatePasswordController,
} from "../controllers/user.controllers.js";

export const routes = express.Router();

routes.post("/register", RegisterUserController);
routes.post("/login", LoginUserController);
routes.post("/logout", LogoutUserContoller);

routes.post("/forgot-password", ForgotPasswordController);
routes.get("/reset-password/:token", ResetPasswordController);
routes.post("/update-password/:id", UpdatePasswordController);

