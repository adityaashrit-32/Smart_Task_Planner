import express from 'express';
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const googleAI = new GoogleGenAI({
  apiKey: "AIzaSyCMIr5CMi29hR9OsC3Jd37Ig-OzGfJwKEw"
});

app.get('/', (req, res) => res.json({ message: 'Smart Task Planner API is running!' }));

app.post('/api/v1/generate', async (req, res) => {
  try {
    const { goal } = req.body;
    if (!goal || goal.trim() === '') {
      return res.status(400).json({ error: 'Goal is required' });
    }

    const prompt = `Your task is to act as a project planner. Based on the following user goal, create a detailed, actionable plan.
User Goal: "${goal}"

Your response MUST be only the raw JSON object, without any surrounding text, explanations, or markdown formatting. The JSON object must have a root key "plan" which is an array of task objects. Each task object must contain: "id", "taskName", "description", "timeline" (a string like "Day 1-2"), and "dependencies" (an array of 'id's that this task depends on).`;

    const result = await googleAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: { systemInstruction: "" }
    });

    let text = result.text || result.response?.text || '';
    if (!text) return res.status(500).json({ error: 'No content generated.' });

    text = text.trim().replace(/^```json\n?/, '').replace(/\n?```$/, '');
    const planData = JSON.parse(text);
    console.log(planData)
    res.json(planData);

  } catch (err) {
    console.error('Error generating plan:', err);
    res.status(500).json({ error: 'Failed to generate plan.' });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
