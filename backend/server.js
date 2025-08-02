/* eslint-disable no-undef */
// api/hackrx/run.js - Vercel Serverless Function
import { GoogleGenerativeAI } from '@google/generative-ai';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // 🔑 Auth check
  const auth = req.headers['authorization'];
  const token = auth?.split(' ')[1];
  const BEARER_TOKEN = process.env.BEARER_TOKEN;

  if (token !== BEARER_TOKEN) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const { documents, questions } = req.body;

  if (!documents || !Array.isArray(questions) || questions.length === 0) {
    return res.status(400).json({ error: 'Invalid input' });
  }

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const context = `
You are an AI assistant for insurance policy analysis.
Answer clearly, based on standard Indian health insurance practices.
If unsure, state assumptions.
    `;

    const answers = [];

    for (const question of questions) {
      const prompt = `${context}\nDocument: ${documents}\nQuestion: ${question}\nAnswer:`;
      try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text()?.trim() || 'No answer generated.';
        answers.push(text);
      } catch (err) {
        console.error('Gemini error:', err.message);
        answers.push(`Could not generate answer for: "${question}"`);
      }
    }

    res.status(200).json({ answers });
  } catch (error) {
    console.error('Server error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

// Optional: Increase timeout (Vercel Pro = 60s)
export const config = {
  maxDuration: 60,
};