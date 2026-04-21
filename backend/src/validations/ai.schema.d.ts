import { z } from "zod";
export declare const generateRequestSchema: z.ZodObject<{
    model: z.ZodDefault<z.ZodString>;
    conversation: z.ZodOptional<z.ZodString>;
    input: z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodObject<{
        role: z.ZodString;
        content: z.ZodArray<z.ZodObject<{
            type: z.ZodString;
            text: z.ZodOptional<z.ZodString>;
            image_url: z.ZodOptional<z.ZodString>;
            file_url: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>]>;
}, z.core.$strip>;
//# sourceMappingURL=ai.schema.d.ts.map