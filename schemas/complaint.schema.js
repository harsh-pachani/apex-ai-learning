import { z } from "zod";



// Response schema for categorized complaint
const ComplaintSchema = z.object({
    category: z.string(),
    severity: z.enum(["Low", "Medium", "High"]),
    requiresInspection: z.boolean(),
    confidence: z.number().min(0).max(100)
});


const ComplaintInputSchema = z.object({
    complaint: z.string()
});

const validateComplaint = (req, res, next) => {
    try {
        // Check if body exists
        if (!req.body) {
            return res.status(400).json({
                message: "Invalid complaint data",
                errors: [{ field: "body", message: "Request body is required" }]
            });
        }

        ComplaintInputSchema.parse(req.body);
        next();
    } catch (error) {
        let formattedErrors = [];

        if (error.errors) {
            formattedErrors = error.errors.map(err => ({
                field: err.path.join("."),
                message: err.message
            }));
        } else if (error.name === "ZodError") {
            formattedErrors = error.issues.map(issue => ({
                field: issue.path.join("."),
                message: issue.message
            }));
        } else {
            formattedErrors = [{ field: "unknown", message: error.message }];
        }

        res.status(400).json({
            message: "Invalid complaint data",
            errors: formattedErrors
        });
    }
}

export { ComplaintInputSchema, validateComplaint, ComplaintSchema };