const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/generate-meal", async (req, res) => {
    const { budget, people, ingredients, goal, time } = req.body;

    const prompt = `
You are a meal planner AI.

User Data:
Budget: ${budget}
People: ${people}
Ingredients: ${ingredients}
Goal: ${goal}
Cooking Time: ${time}

Return JSON only:
{
  "breakfast": {"name":"", "ingredients":[]},
  "lunch": {"name":"", "ingredients":[]},
  "dinner": {"name":"", "ingredients":[]},
  "grocery": [],
  "substitutions": [],
  "budget": {
    "estimatedCost": 0,
    "fits": true,
    "remaining": 0
  }
}
`;

    res.json({ message: "Backend working", prompt });
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});