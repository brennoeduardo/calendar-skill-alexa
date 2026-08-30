import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import { ExpressAdapter } from "ask-sdk-express-adapter";
import { skill } from "./services/alexa.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 8000;

const adapter = new ExpressAdapter(skill, true, true);

app.post(
  "/alexa",
  (req, res, next) => {
    console.log("Alexa acessou o endpoint!");
    next();
  },
  ...adapter.getRequestHandlers()
);

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "Alexa API funcionando.",
  });
});

app.get("/greetings", (_req, res) => {
  res.json({
    status: "OK",
  });
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});