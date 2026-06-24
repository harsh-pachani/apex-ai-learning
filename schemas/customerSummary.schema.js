import { z } from "zod";

export const CustomerSummaryInputSchema = z.object({
    customer: z.object({
        id: z.string(),
        name: z.string(),
        phone: z.string()
    }),
    vehicle: z.object({
        registrationNumber: z.string(),
        make: z.string(),
        model: z.string(),
        year: z.number(),
        currentMileage: z.number()
    }),
    appointments: z.object({
        lastVisit: z.string().nullable(),
        missedAppointments: z.number(),
        upcomingAppointment: z.string().nullable()
    }),
    serviceHistory: z.array(z.object({
        serviceDate: z.string(),
        invoiceNumber: z.string().optional(),
        invoiceAmount: z.number(),
        services: z.array(z.string())
    })),
    invoiceStats: z.object({
        totalInvoices: z.number(),
        lifetimeSpend: z.number(),
        averageInvoiceValue: z.number(),
        technicianNotes: z.array(z.string()).optional()
    }),
    technicianNotes: z.array(z.string()).optional()
});

export const CustomerSummaryOutputSchema = z.object({
    summary: z.string(),
    recommendedFollowUp: z.boolean(),
    followUpReason: z.string(),
    priority: z.enum(["Low", "Medium", "High"])
});

export function validateCustomerSummaryInput(req, res, next) {
    const result = CustomerSummaryInputSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            error: "Invalid input",
            details: result.error.issues
        });
    }

    req.body = result.data;
    next();
}