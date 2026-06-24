//Step 1st is inside chat.js
//Step 2nd is inside index2.js
import express from "express";
const app = express();
const port = 3000;
import invoiceExplainationRoute from "./routes/invoiceExplaination.route.js";
import categorizeComplaintRoute from "./routes/complaint.route.js";
import customerSummaryRoute from "./routes/customerSummary.route.js";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(invoiceExplainationRoute);
app.use(categorizeComplaintRoute);
app.use(customerSummaryRoute);

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});