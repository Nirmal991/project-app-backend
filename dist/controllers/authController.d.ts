import type { Request, Response } from "express";
import type { IUser } from "../models/User.js";
export declare const createToken: (user: IUser) => string;
export declare const signUp: (req: Request, res: Response) => Promise<void | Response<any, Record<string, any>>>;
export declare const login: (req: Request, res: Response) => Promise<void | Response<any, Record<string, any>>>;
export declare const logout: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=authController.d.ts.map