import { z } from "zod";

const InvoiceExplanationSchema = z.array(
    z.object({
        majorCostItem: z.string(),
        customerFriendlyExplanation: z.string(),
        estimatedCost: z.number()
    })
)
export { InvoiceExplanationSchema };