import { config } from './src/config/config.js';
import app from './src/app.js';

app.listen(config.port, () => {
  console.log(`🚀 Servidor en http://localhost:${config.port}`);
  console.log(`🔐 Auth API lista`);
});