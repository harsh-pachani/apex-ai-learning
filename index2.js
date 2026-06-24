//Step 1st is inside chat.js
import { categorizeComplaint, explainInvoice } from "./services/ai.service.js";
console.log("Starting the application...");
async function main() {
    try {
        [
            "Brakes squeak while driving",
            "Engine overheats",
            "Battery dies overnight",
            "Gear shifts are rough",
        ].forEach(async (complaint) => {
            const result = await categorizeComplaint(complaint);

            console.log(`Result for CategorizeComplaint(): ${complaint}`, result);
        });

        const invoice = [
            {
                service: "Oil Change",
                amount: 1500
            },
            {
                service: "Brake Pad Replacement",
                amount: 4500
            }
        ];

        const explanation =
            await explainInvoice(invoice);

        console.log("Result for ExplainInvoice:", explanation);

    } catch (error) {
        console.error(error.message);
    }
}

main();