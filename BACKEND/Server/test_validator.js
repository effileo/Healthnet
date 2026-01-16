import { z } from 'zod';

const nameSchema = z.string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name cannot exceed 50 characters")
    .regex(/^[a-zA-Z\s-]+$/, "Name can only contain letters, spaces, and hyphens");

const passwordSchema = z.string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain at least one uppercase letter")
    .regex(/[a-z]/, "Must contain at least one lowercase letter")
    .regex(/[0-9]/, "Must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "Must contain at least one special character");

const phoneSchema = z.string()
    .regex(/^\+?[0-9]\d{1,14}$/, "Invalid phone format")
    .optional()
    .or(z.literal(''));

const baseUserSchema = z.object({
    firstName: nameSchema,
    lastName: nameSchema,
    email: z.string().email("Invalid email address").toLowerCase(),
    password: passwordSchema.optional(),
    phone: phoneSchema,
});

const doctorSchema = z.object({
    specialization: z.string().min(2).max(100),
    licenseNo: z.string().min(5).max(50),
});

const registerValidator = z.discriminatedUnion('role', [
    baseUserSchema.extend({
        role: z.literal('DOCTOR'),
        ...doctorSchema.shape
    }),
    // Adding a catch-all or other members if needed for testing
    baseUserSchema.extend({
        role: z.literal('PATIENT'),
    })
]);

const payload = {
    role: "DOCTOR",
    firstName: "Hachalu",
    lastName: "Alemayehu",
    email: "fitaalemayehu12@gmail.com",
    phone: "0933610562",
    licenseNo: "LC-125",
    specialization: "neurology",
    facilityId: 1
};

try {
    const result = registerValidator.parse(payload);
    console.log("✅ Validation Succeeded:", result);
} catch (error) {
    console.log("❌ Validation Failed:", JSON.stringify(error.issues, null, 2));
}
