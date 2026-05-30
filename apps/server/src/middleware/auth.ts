import type { NextFunction, Request, Response } from "express";
import ResponseWriter from "../class/response_writer.js";
import jwt from "jsonwebtoken";
import type { AuthUser } from "../types/express.js";


export default function auth(req: Request, res: Response, next: NextFunction) {
    try {

        const auth_header = req.headers.authorization;
        if (!auth_header || !auth_header.startsWith("Bearer ")) {
            ResponseWriter.not_authorized(res);
            return;
        }

        let token = auth_header.split(" ")[1];
        if (!token || token.length == 0) {
            ResponseWriter.not_authorized(res);
            return;
        }

        let secret = process.env.AUTH_SECRET || "";

        const decoded = jwt.verify(token, secret) as AuthUser;
        req.user = decoded;
        next();

    } catch (error) {
        console.error("error in auth middleware: ", error);
        ResponseWriter.system_error(res);
    }

}