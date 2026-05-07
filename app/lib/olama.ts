export async function generateCode(
  systemPmt: string,
  userPmt: string
) {
  try {
    const response = await fetch(
      "http://localhost:11434/api/generate",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "deepseek-coder",
          prompt: `${systemPmt}${userPmt}`,
          stream: false,
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Ollama API failed");
    }

    const data = await response.json();

    return {
      success: true,
      code: data.response,
    };
  } catch (error: unknown) {
    return {
      success: false,
      error: (error as Error).message,
    };
  }
}