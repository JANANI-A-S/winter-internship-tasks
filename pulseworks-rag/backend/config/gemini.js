
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Create Gemini client
const gemini = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
);

// Export Gemini client
export default gemini;
