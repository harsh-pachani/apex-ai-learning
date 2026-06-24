import { Router } from "express";
const router = Router();
import { categorizeComplaint } from "../services/ai.service.js";
import { validateComplaint } from "../schemas/complaint.schema.js";

router.post("/categorize-complaint", validateComplaint, async (req, res) => {
    try {
        const complaint = req.body.complaint;
        const result = await categorizeComplaint(complaint);

        console.log("Complaint: ", complaint, "\nReceived Response of the complaint from AI:", result);

        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;