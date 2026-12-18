import { Request, Response, NextFunction } from "express";

export const requestLogger = (
    req: Request,
    res: Response,
    next: NextFunction
) => {

    console.log("HTTP Method:", req.method);
    console.log("Request URL:", req.originalUrl);
    console.log("Request Time:", new Date().toISOString());

    next();
};