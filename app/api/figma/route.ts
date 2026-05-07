//import { getFigmaFile } from "../../lib/figma";
import { generateCode } from "../../lib/olama";

export async function GET() {
  console.log("Received GET request for Figma file");
  
  const systemPmt = "You are a helpful assistant that generates code based on user prompts.";
  const userPmt = "Create a java fiction for generting prime numbers betweee 1 to 100";
  const figma = await generateCode(systemPmt, userPmt);
    return Response.json({
    success: true,
    figma,
  });
}