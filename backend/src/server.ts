import express from "express";
import cors from "cors";
import ticketRoutes from "./routes/ticketRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";
import agentRoutes from "./routes/agentRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
const app = express();

const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use("/api/tickets", ticketRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/agents", agentRoutes);
app.use("/api/tickets", messageRoutes);
app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "FlowDesk API is running",
  });
});

app.listen(PORT, () => {
  console.log(`FlowDesk API running on http://localhost:${PORT}`);
});