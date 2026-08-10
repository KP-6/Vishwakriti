const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { Configuration, OpenAIApi } = require('openai');

const app = express();
const port = 3000;

// OpenAI API Key
const configuration = new Configuration({
  apiKey: 'YOUR_OPENAI_API_KEY',
});
const openai = new OpenAIApi(configuration);

// Middleware
app.use(bodyParser.json());
app.use(cors());

// Predefined FAQs
const faq = [
  { question: "What products do you sell?", answer: "We sell handcrafted items like pottery, textiles, jewelry, and home decor." },
  { question: "How can I make a purchase?", answer: "Browse our collection, select an item, and proceed to checkout!" },
  { question: "Do you offer international shipping?", answer: "Yes, we ship worldwide. Check our shipping policy for more details." },
  { question: "What is Vishwakriti?", answer: "Vishwakriti is a marketplace celebrating India's rich cultural heritage through handcrafted treasures." }
];

// Chat Endpoint
app.post('/chat', async (req, res) => {
  const { query } = req.body;

  // Check for FAQ responses
  const faqResponse = faq.find(f => query.toLowerCase().includes(f.question.toLowerCase()));
  if (faqResponse) {
    return res.json({ answer: faqResponse.answer });
  }

  // If no FAQ match, send the query to OpenAI
  try {
    const response = await openai.createChatCompletion({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: query }],
    });

    res.json({ answer: response.data.choices[0].message.content });
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
