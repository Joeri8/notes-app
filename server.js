import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || "development";

// Health check
app.get("/health", (req, res) => {
  console.info("INFO: Health check successful");
  res.json({ status: "ok" });
});

// Servera React-applikationen
app.use(express.static("dist"));

// Hantera felaktiga adresser
app.use((req, res) => {
  console.error(`ERROR: Page not found - ${req.path}`);
  res.status(404).send("Page not found");
});

// Starta servern
app.listen(PORT, "0.0.0.0", () => {
  console.info(`INFO: Server started on port ${PORT}`);
  console.info(`INFO: Environment: ${NODE_ENV}`);
});