
import { Router } from "express";
import { authController } from "./auth.controller.js";
import { loginSchema, registerSchema } from "./auth.schema.js";
import { validate } from "../../middlewares/validate.js";
import { userController } from "../user/user.controller.js";
import { authRepository } from "./auth.repository.js";

const router = Router();

//___________( Registration endpoint )_______________

router.post(
    "/register",
    validate(registerSchema), 
    userController.register.bind(userController)
);

//___________( Login endpoint )_______________

router.post(
  "/login",
  validate(loginSchema),
  authController.login.bind(authController)
);

//___________( Token Refresh endpoint )_______________

router.post(
    "/refresh",
    authController.refresh.bind(authRepository)
);

export default router;


