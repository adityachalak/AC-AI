
require("dotenv").config();

const express = require("express");
const { GoogleGenAI } = require("@google/genai");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

app.get("/", (req, res) => {
    res.send("AC AI Backend is Running!");
});

app.post("/chat", async (req, res) => {
    try {
        const message = req.body.message;

        if (!message) {
            return res.status(400).json({
                error: "Message is required"
            });
        }

        const response = await ai.models.generateContent({
           model: "gemini-3.5-flash-lite",
            contents: message
        });

        res.json({
            reply: response.text
        });

    } catch (error) {
        console.error("Gemini Error:", error.message);

        res.status(500).json({
            error: "AI response failed. Please try again."
        });
    }
});

app.listen(3000, () => {
    console.log("AC AI Server Started!");
    console.log("Open http://localhost:3000/chat.html");
});
