import dotenv from 'dotenv';
dotenv.config();

import { ChatGroq } from "@langchain/groq";
import rl from "readline/promises";
import { stdin, stdout } from 'process';

const readline = rl.createInterface({
    input: stdin,
    output: stdout
});


const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY
});


while (true) {
    const userInput = await readline.question("Enter your msg : ");

    const response = await llm.stream([
        {
            role: "user",
            content: userInput
        }
    ]);

    for await (const chunk of response) {
        process.stdout._write(chunk.content);
    }


    process.stdout.write("\n \n");
}