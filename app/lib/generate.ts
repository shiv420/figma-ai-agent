import { client } from "./openapi";
//import fs from "fs";
//import path from "path";

export async function generateCode() {
  try {
    // Read prompt file
   // const promptPath = path.join(
     // process.cwd(),
      //"prompt",
      //"prompt.txt"
    //);

   // const systemPrompt = fs.readFileSync(promptPath, "utf-8");

    // User prompt
    
    //const userPrompt = `Convert this Figma JSON into a Next.js component.
    //${JSON.stringify(layout, null, 2)}`;


    const userPmt = "Create a java fiction for generting prime numbers betweee 1 to 100";
    const systemPmt = `You are a helpful assistant that generates code
                    based on user prompts.`;
    // OpenAI API call
    
    const completion = await client.chat.completions.create({
      model: "gpt-4.1",
      messages: [
        {
          role: "system",
          content: userPmt,
        },
        {
          role: "user",
          content: systemPmt,
        },
      ],
      temperature: 0.2,
      max_tokens: 1024,
    });

    return completion.choices[0]?.message?.content || "";
  } catch (error: unknown) {
    console.error("Code generation error:", (error as Error).message);
    return {
      errorCode: (error as Error).message || "INVALID_API_KEY",
      //errorMessage: (error as Error).message || "Invalid OpenAI API key",
    };

    //throw error;
  }
}