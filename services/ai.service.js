import ollama from "ollama";
import { ComplaintSchema } from "../schemas/complaint.schema.js";
// import { InvoiceExplanationSchema } from "../schema.js";
import { InvoiceExplanationSchema, InvoiceItemSchema } from "../schemas/invoiceExplaination.schema.js";

export async function categorizeComplaint(complaint) {
    const response = await ollama.chat({
        model: "llama3.2",
        options: {
            temperature: 0
        },
        messages: [
            {
                role: "user",
                content: `
                    You are a mechanic service advisor.

                    Respond ONLY with valid JSON.

                    Schema:
                    {
                        "category": string,
                        "severity": "Low" | "Medium" | "High",
                        "requiresInspection": boolean,
                        "confidence": number
                    }

                    Customer Complaint:
                    ${complaint}
                    `
            }
        ]
    });

    try {
        const parsed = JSON.parse(response.message.content);

        const result = ComplaintSchema.safeParse(parsed);

        if (!result.success) {
            throw new Error(
                `Validation failed: ${JSON.stringify(result.error.issues)}`
            );
        }

        return result.data;
    } catch (error) {
        throw new Error(`AI response invalid: ${error.message}`);
    }
}


export async function explainInvoice(invoice) {
    const response = await ollama.chat({
        model: "llama3.2",
        options: {
            temperature: 0
        },
        messages: [
            {
                role: "user",
                content: `
                    You are a mechanic invoice assistant.

                    Respond ONLY with valid JSON.

                    Schema:
                    {
                    "majorCostItem": string,
                    "customerFriendlyExplanation": string
                    }

                    Invoice:
                    ${JSON.stringify(invoice)}
                `
            }
        ]
    });

    const parsed = JSON.parse(response.message.content);

    const result =
        InvoiceItemSchema.safeParse(parsed);

    if (!result.success) {
        console.log("Error details(explainInvoice-ai.service.js):", result);
        throw new Error("Invalid invoice explanation", result.error);
    }

    return result.data;
}

import { CustomerSummaryOutputSchema } from "../schemas/customerSummary.schema.js";

export async function explainCustomerSummary(summary) {
    const response = await ollama.chat({
        model: "llama3.2",
        options: {
            temperature: 0
        },
        messages: [
            {
                role: "user",
                content: `
                    You are a mechanic service advisor.

                    Respond ONLY with valid JSON.

                    Schema:
                    {
                    "summary": string,
                    "recommendedFollowUp": boolean,
                    "followUpReason": string,
                    "priority": "Low" | "Medium" | "High"
                    }

                    Customer Data:
                    ${JSON.stringify(summary)}
                `
            }
        ]
    });

    const parsed = JSON.parse(response.message.content);

    const result = CustomerSummaryOutputSchema.safeParse(parsed);

    if (!result.success) {
        console.log("Error details(explainCustomerSummary-ai.service.js):", result);
        throw new Error("Invalid customer summary", result.error);
    }

    return result.data;
}