import { Router } from "express";
const router = Router();
import { explainInvoice } from "../services/ai.service.js";
import { validateInvoiceExplanation } from "../schemas/invoiceExplaination.schema.js";

router.post("/explain-invoice", validateInvoiceExplanation, async (req, res) => {
    try {
        const invoice = req.body;
        console.log("Received invoice for explanation:", invoice);

        const explanation = await explainInvoice(invoice);

        res.json(explanation);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;