import { NextFunction, Request, Response } from "express";
import { ZodError, ZodType } from "zod";



export const validate = (schema: ZodType) => {

    return (req: Request, res: Response, next: NextFunction) => {

        const result = schema.safeParse(req.body);
 
        if(!result.success) {

          return  next(result.error);
        }
        
        req.body = result.data;

        next();

    };

};