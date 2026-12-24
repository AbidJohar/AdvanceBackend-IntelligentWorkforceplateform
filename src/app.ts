
import express from "express";
import departmentRoutes from "./modules/department/department.routes.js"
import { errorMiddleware } from "./middlewares/error.middleware.js";
import { requestLogger } from "./middlewares/logger.middleware.js";
import employeeRoutes from "./modules/employee/employee.route.js";
import roleRoutes from "./modules/role/role.route.js";
import userRoutes from "./modules/user/user.route.js";

const app = express();

// Global middleware
app.use(express.json());
app.use(requestLogger);

// Health endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Employee Management API is running",
  });
});

//______________( Application routes entry point )________________

app.use("/api/v1/department", departmentRoutes);
app.use("/api/v1/employee", employeeRoutes);
app.use("/api/v1/role", roleRoutes);
app.use("/api/v1/user", userRoutes);    



//_______________( Global error )______________________

app.use(errorMiddleware);

export default app;
