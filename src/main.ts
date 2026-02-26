import "dotenv/config";
import "./db";

import express from "express";
import routes from "./routes/index"; // 👈 only one import
import { syncPermissions } from "./common/utils/permissions";

const app = express();

if (!process.env.RTSP_ENC_KEY) {
  throw new Error("RTSP_ENC_KEY not defined");
}

app.use(express.json());

syncPermissions().catch((error) => {
  console.error("Failed to sync permissions:", error);
});

// 👉 ALL routes here
app.use("/", routes);

app.get("/health", (_, res) => {
  res.json({ status: "OK" });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
