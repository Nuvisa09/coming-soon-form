import {z} from "zod";

export const waitlistSchema = z.object({
    email: z
        .string ()
        .min(1, {message: "Email tidak boleh kosong."})
        .email({message: "Format email tidak valid."}),

    terms: z.boolean().refine(val => val === true, {
        message: "Harus mencentang persetujuan.",
    })
});

export type WaitlistFormValues = z.infer<typeof waitlistSchema>;