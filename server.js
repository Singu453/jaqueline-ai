
const express = require("express");
const OpenAI = require("openai");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (!message) {
      return res.status(400).json({
        error: "Tafadhali andika ujumbe."
      });
    }

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      instructions: "You are JAQUELINE AI, a helpful, friendly AI assistant. Reply in the language used by the user.",
      input: message
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error("AI Error:", error.message);

    res.status(500).json({
      error: "JAQUELINE AI imepata hitilafu. Jaribu tena."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("JAQUELINE AI is running on port " + PORT);
});
