import { Router } from "express";
const router = Router();
import { explainCustomerSummary } from "../services/ai.service.js";
import { validateCustomerSummaryInput } from "../schemas/customerSummary.schema.js";

router.post("/customer-summary", validateCustomerSummaryInput, async (req, res) => {
    try {
        const customerSummary = req.body;
        console.log("Received explanation for customerSummary:", customerSummary);

        const explanation = await explainCustomerSummary(customerSummary);

        res.json(explanation);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;