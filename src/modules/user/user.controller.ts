
import type { Request, Response, NextFunction } from "express";
import { userService } from "./user.service.js";
import type { RegisterDTO } from "../auth/auth.schema.js";

export class UserController {
  async register(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const data = req.body as RegisterDTO;

      const user = await userService.registerUser(data);

      res.status(201).json({
        success: true,
        message: "User registered successfully",
        data: user,
      });
    } catch (error) {
      next(error);
    }
  }
}

export const userController = new UserController();
