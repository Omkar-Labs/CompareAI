import z from "zod";


export const openaiResponseSchema = z.object({
    message:z.string().min(10)
});

export const geminiResponseSchema = z.object({
    message:z.string().min(10)
});

export const anthropicResponseSchema = z.object({
    message:z.string().min(10)
});