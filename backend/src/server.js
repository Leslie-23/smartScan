import { config } from "./config/env.js";
import app from "./app.js";

const PORT = config.port;

app.listen(PORT, () => {
  console.log(`🚀 SmartScan Backend running on port ${PORT}`);
  console.log(`📁 Environment: ${config.nodeEnv}`);
  console.log(`🔗 Health check: http://localhost:${PORT}/api/health`);
});
