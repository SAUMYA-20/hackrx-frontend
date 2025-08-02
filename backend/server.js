import express, { json } from 'express';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config(); // Load .env

const app = express();

app.use(cors());
app.use(json());

const PORT = 8000;

// 🔑 Load API key from .env
// eslint-disable-next-line no-undef
const VITE_GEMINI_API_KEY = process.env.VITE_GEMINI_API_KEY;

if (!VITE_GEMINI_API_KEY) {
  console.error("❌ Missing GEMINI_API_KEY in .env file");
}

const genAI = new GoogleGenerativeAI(VITE_GEMINI_API_KEY);

// Auth token from challenge
const BEARER_TOKEN = "08cce99d035767f7fc3f40fba0da69329f4ab8fd0ec49e9206ae88890287d836";

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (token !== BEARER_TOKEN) {
    return res.status(401).json({ error: "Unauthorized: Invalid or missing token" });
  }
  next();
}

// 🔮 Main endpoint: /hackrx/run
app.post('/api/v1/hackrx/run', authenticateToken, async (req, res) => {
  const { documents, questions } = req.body;

  if (!documents || !Array.isArray(questions) || questions.length === 0) {
    return res.status(400).json({ error: "Invalid input: 'documents' and 'questions' are required." });
  }

  console.log("📄 Document:", documents);
  console.log("❓ Questions:", questions);

  try {
    const answers = [];

    const contextPrompt = `
You are an AI assistant specialized in interpreting insurance policies.
Answer each question clearly, concisely, and accurately based on standard Indian health insurance practices.
If a detail is not specified, make a reasonable inference but state assumptions.
Be professional and structured.
`;

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    for (const question of questions) {
      const prompt = `${contextPrompt}\n\nDocument: ${documents}\nQuestion: ${question}\nAnswer:`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      let text = response.text().trim();

      if (!text) {
        text = "Unable to generate answer. The model did not return a valid response.";
      }

      answers.push(text);
    }

    res.json({ answers });
  } catch (error) {
    console.error("Gemini API Error:", error.message);
    res.status(500).json({
      error: "Failed to process request with AI model",
      details: error.message.includes("API Key") ? "Invalid or missing Gemini API Key" : error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`✅ HackRx Backend running at http://localhost:${PORT}`);
  console.log(`🟢 Gemini API Key loaded: Yes`);
  console.log(`💡 Test with POST /api/v1/hackrx/run`);
});