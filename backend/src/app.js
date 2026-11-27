import express from 'express';
import cors from 'cors';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { env } from './config/env.js';
import rutas from './routes/index.js';
import { manejadorErrores, manejadorNoEncontrado } from './middlewares/manejadorErrores.js';

// Composición de la aplicación Express. No abre ningún puerto (eso lo hace server.js),
// para poder probar la API sin ocupar un puerto fijo.
const app = express();

app.disable('x-powered-by');
app.use(cors({ origin: env.corsOrigen }));
app.use(express.json({ limit: '100kb' }));

app.use('/api', rutas);

// Producción (Railway): si existe el frontend compilado (frontend/dist), el mismo servidor lo
// entrega. Así frontend y API comparten dominio y HTTPS (la cámara lo exige) y no hace falta CORS.
// En desarrollo no existe dist/ y esto no hace nada: el frontend sigue en Vite (puerto 5173).
const carpetaFrontend = fileURLToPath(new URL('../../frontend/dist', import.meta.url));
if (existsSync(path.join(carpetaFrontend, 'index.html'))) {
  app.use(express.static(carpetaFrontend));
  // Rutas de React (p. ej. /clientes): cualquier GET que no sea /api recibe index.html.
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) return next();
    res.sendFile(path.join(carpetaFrontend, 'index.html'));
  });
}

app.use(manejadorNoEncontrado);
app.use(manejadorErrores);

export default app;
