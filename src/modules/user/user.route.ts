
import { Router } from "express";
import { userController } from "./user.controller.js";
import { validate } from "../../middlewares/validate.js";
import { registerSchema } from "../auth/auth.schema.js";

const router = Router();

router.post(
  "/register",
  validate(registerSchema),
  userController.register.bind(userController)
);

export default router;
