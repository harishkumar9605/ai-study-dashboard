import express from 'express';
import OpenAI from 'openai';

const router = express.Router();
const mockTasks = [
  { id: 1, title: 'Finish math revision', deadline: 'Today', priority: 'High', completed: false },
  { id: 2, title: 'Read biology notes', deadline: 'Tomorrow', priority: 'Medium', completed: true },
  { id: 3, title: 'Plan weekly schedule', deadline: 'Friday', priority: 'Low', completed: false }
];
const mockNotes = [
  { id: 1, title: 'React Hooks', content: 'useState and useEffect make functional components powerful.' },
  { id: 2, title: 'Study strategy', content: 'Pomodoro sessions with focused 25-minute blocks.' }
];

router.get('/status', (req, res) => {
  res.json({ status: 'ok' });
});

router.get('/tasks', (req, res) => {
  res.json({ tasks: mockTasks });
});

router.get('/notes', (req, res) => {
  res.json({ notes: mockNotes });
});

router.post('/assistant', async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(500).json({ error: 'OpenAI API key not configured' });
  }

  try {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are a helpful study assistant for students.' },
        { role: 'user', content: prompt }
      ],
      max_tokens: 300
    });

    const answer = completion.choices[0]?.message?.content ?? 'No response';
    res.json({ answer });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Assistant request failed' });
  }
});

export default router;
