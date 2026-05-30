import type { Request, Response } from "express";
import z from "zod";
import jwt from "jsonwebtoken";
import ResponseWriter from "../class/response_writer.js";
import { prisma } from "@rag/database";

const signin_schema = z.object({
    name: z.string().min(2).max(15),
    email: z.email(),
    image: z.string().min(2).max(200).optional(),
});

export default async function (req: Request, res: Response) {
    const body = signin_schema.safeParse(req.body);

    if (!body.success) {
        ResponseWriter.invalid_data(res);
        return;
    }

    const { name, email, image } = body.data;

    try {
        const user = await prisma.user.upsert({
            where: { email },
            update: { name, image: image ?? null },
            create: { name, email, image: image ?? null },
        });

        const secret = process.env.JWT_SECRET;
        if (!secret) {
            ResponseWriter.system_error(res);
            return;
        }

        const token = jwt.sign({ id: user.id, email: user.email }, secret, { expiresIn: "7d" });

        ResponseWriter.success(res, { user, token }, "Signed in successfully");
    } catch {
        ResponseWriter.system_error(res);
    }
}