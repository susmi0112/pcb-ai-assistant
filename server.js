const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const OpenAI = require('openai');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post('/pcb-ai', async (req, res) => {

  try {

    const userPrompt = req.body.prompt;

    const response = await openai.chat.completions.create({

      model: 'gpt-4.1-mini',

      messages: [

        {
          role: 'system',
          content: `
You are an expert PCB design assistant.

Your job:
- Understand PCB project requests
- Suggest components
- Explain connections
- Suggest PCB type
- Keep answers beginner friendly
`
        },

        {
          role: 'user',
          content: userPrompt
        }

      ]

    });

    const aiReply = response.choices[0].message.content;

    res.json({
      success: true,
      result: aiReply
    });

  } catch (error) {

    console.log(error);

    res.json({
      success: false,
      message: 'AI Error'
    });

  }

});

app.listen(3000, () => {
  console.log('PCB AI running on http://localhost:3000');
});