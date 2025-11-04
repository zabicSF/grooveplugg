import "dotenv/config.js";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import eventsRouter from "./events.routes.js";

const app = express();

app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: "5mb" }));

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.use("/api/events", eventsRouter);

const port = process.env.PORT || 5050;
app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
