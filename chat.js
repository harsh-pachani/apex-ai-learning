// const { Ollama } = require('ollama');
import { Ollama } from 'ollama';
import { InvoiceExplanationSchema } from './schema.js';

const ollama = new Ollama({
  host: 'http://127.0.0.1:11434'
});

async function main() {
  //Level 2
  const response = await ollama.chat({
    model: "llama3.2",
    messages: [
      {
        role: "user",
        content: `
        You are an API.

        Respond ONLY with valid JSON.

        Schema:
        {
          "majorCostItem": string,
          "customerFriendlyExplanation": string,
          "estimatedCost": number
        }

        Invoice:
        - Oil Change: $75
        - Brake Pad Replacement: $450
        `
      }
    ]
  });

  //Level 1

  // const response = await ollama.chat({
  //   model: 'llama3.2',
  //   messages: [
  //     {
  //       role: 'user',
  //       content: 'Explain a mechanic invoice in simple language. Response with JSON format'
  //     }
  //   ]
  // });

  const content = response.message.content;
  console.log("Response from Ollama:", content);

  const parsed = JSON.parse(content);
  const result = InvoiceExplanationSchema.safeParse(parsed);
  if (!result.success) {
    console.error("Invalid AI response");

    console.log(result.error.issues);

    return;
  }
  console.log("Valid AI response");
  console.log(result.data);
}

main();