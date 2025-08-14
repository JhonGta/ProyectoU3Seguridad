import express from 'express';
import https from 'https';
import fs from 'fs';
import helmet from 'helmet';
import routes from './routes';
import { applyABAC } from './middlewares/abac';
import { captchaMiddleware } from './middlewares/captcha';
import { twoFAMiddleware } from './middlewares/twofa';
import { config } from './config/env';

const app = express();

app.use(helmet());
app.use(express.json());
app.use(captchaMiddleware);
app.use(twoFAMiddleware);
app.use(applyABAC);
app.use('/api', routes);

// HTTPS options (certificates must be configured by user)
const httpsOptions = {
  key: config.HTTPS_KEY_PATH ? fs.readFileSync(config.HTTPS_KEY_PATH) : undefined,
  cert: config.HTTPS_CERT_PATH ? fs.readFileSync(config.HTTPS_CERT_PATH) : undefined
};

const PORT = config.PORT || 3000;

if (!httpsOptions.key || !httpsOptions.cert) {
  console.error('Faltan las rutas de los certificados HTTPS en el archivo .env');
  process.exit(1);
}

https.createServer(httpsOptions, app).listen(PORT, () => {
  console.log(`Secure server running on https://localhost:${PORT}`);
});
