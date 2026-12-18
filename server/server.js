/**
 * @file server/server.js
 * @brief Loads environment configuration and starts the Express HTTP server.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

import 'dotenv/config';          // loads server/.env first
import app from './src/app.js';

const PORT = process.env.PORT || 3000;
/** @brief Logs the configured port when the server starts listening. */
app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
