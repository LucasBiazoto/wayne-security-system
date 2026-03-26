import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes.js";
import resourceRoutes from "./routes/resourceRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// ROTAS
app.use("/auth", authRoutes);
app.use("/resources", resourceRoutes);
app.use("/dashboard", dashboardRoutes);

// TESTE
app.get("/", (req, res) => {
  res.send("API Wayne Security funcionando 🚀");
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});