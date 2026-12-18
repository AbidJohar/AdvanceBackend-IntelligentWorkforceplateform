import { NextFunction, Request, Response } from "express";
import { departmentService } from "./department.service.js";
import { ApiError } from "../../utils/AppErrors.js";



export class DepartmentController {



    //__________( Create employee )______________
    async create(
        req: Request,
        res: Response,
        next: NextFunction
    ) {

        try {

            const department = await departmentService.createDepartment(req.body);

            return res.status(201).json({
                success: true,
                message: "Department created successfully",
                data: department
            })

        } catch (error) {
            next(error)
        }
    }

    //__________( Get all employees )______________

    async getAll(
        req: Request,
        res: Response,
        next: NextFunction
    ) {

        try {

            const departments = await departmentService.getAllDepartments();

            return res.status(200).json({
                sucess: true,
                message: "All department fetch successfully",
                data: departments
            })

        } catch (error) {
            next(error);
        }


    }

    //______________( Get department by id )______________________

    async getDepartmentById(
        req: Request,
        res: Response,
        next: NextFunction
    ) {

        try {
 
          
            
            const id = Number(req.params.id);

            console.log("ID : ",id);
            

            const department = await departmentService.getDepartmentById(id);

            return res.status(200).json({
                sucess: true,
                message: `Department with ID : ${id} fetch successfully`,
                data: department,
            });

        } catch (error) {
            next(error);
        }


    }

    // Update department
async update(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      throw new ApiError(400, "Invalid department ID");
    }

    const department = await departmentService.updateDepartment(
      id,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Department updated successfully",
      data: department,
    });

  } catch (error) {
    next(error);
  }
}

// Delete department
async delete(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      throw new ApiError(400, "Invalid department ID");
    }

    await departmentService.deleteDepartment(id);

    return res.status(200).json({
      success: true,
      message: "Department deleted successfully",
    });

  } catch (error) {
    next(error);
  }
}


}


export const departmentController = new DepartmentController();