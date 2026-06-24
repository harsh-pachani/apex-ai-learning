import { z } from "zod";

// Schema for validating user input (req.body)
const InvoiceInputSchema = z.array(
    z.object({
        service: z.string(),
        amount: z.number()
    })
).min(1);

// Schema for validating AI output
const InvoiceItemSchema = z.array(z.object({
    majorCostItem: z.string(),
    customerFriendlyExplanation: z.string()
}));

const InvoiceExplanationSchema = z.array(InvoiceItemSchema).min(1);

const validateInvoiceExplanation = (req, res, next) => {
    try {
        if (!req.body) {
            return res.status(400).json({
                message: "Invalid invoice data",
                errors: [{ field: "body", message: "Request body is required" }]
            });
        }

        if (!Array.isArray(req.body)) {
            return res.status(400).json({
                message: "Invalid invoice data",
                errors: [{ field: "body", message: "Request body must be an array of service items" }]
            });
        }

        InvoiceInputSchema.parse(req.body);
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
            message: "Invalid invoice data",
            errors: formattedErrors
        });
    }
}

export { InvoiceInputSchema, InvoiceItemSchema, InvoiceExplanationSchema, validateInvoiceExplanation };