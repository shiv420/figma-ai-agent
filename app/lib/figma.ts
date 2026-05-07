import axios from "axios";

const FIGMA_API = "https://api.figma.com/v1/files";

const FIGMA_API_KEY="figd_skNVLq35hwl2sySDkZzggv6RxF3Y1lAGL-quuubs"
//
const FIGMA_FILE_KEY="2t5cOlyHt5Kdpv8QIvzIm4"


export async function getFigmaFile() {
    //console.log("Fetching Figma file...");
    //console.log("FIGMA_FILE_KEY:", process.env.FIGMA_FILE_KEY);
    //console.log("FIGMA_API_KEY:", process.env.FIGMA_API_KEY ? "****" : "Not Set");
    const response = await axios.get(
    `${FIGMA_API}/${FIGMA_FILE_KEY}`,
    {
      headers: {
        "X-Figma-Token": FIGMA_API_KEY,
      },
    }
  );

  return response.data;
}