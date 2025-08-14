"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const https_1 = __importDefault(require("https"));
const fs_1 = __importDefault(require("fs"));
const helmet_1 = __importDefault(require("helmet"));
const routes_1 = __importDefault(require("./routes"));
const abac_1 = require("./middlewares/abac");
const captcha_1 = require("./middlewares/captcha");
const twofa_1 = require("./middlewares/twofa");
const env_1 = require("./config/env");
const app = (0, express_1.default)();
app.use((0, helmet_1.default)());
app.use(express_1.default.json());
app.use(captcha_1.captchaMiddleware);
app.use(twofa_1.twoFAMiddleware);
app.use(abac_1.applyABAC);
app.use('/api', routes_1.default);
// HTTPS options (certificates must be configured by user)
const httpsOptions = {
    key: env_1.config.HTTPS_KEY_PATH ? fs_1.default.readFileSync(env_1.config.HTTPS_KEY_PATH) : undefined,
    cert: env_1.config.HTTPS_CERT_PATH ? fs_1.default.readFileSync(env_1.config.HTTPS_CERT_PATH) : undefined
};
const PORT = env_1.config.PORT || 3000;
if (!httpsOptions.key || !httpsOptions.cert) {
    console.error('Faltan las rutas de los certificados HTTPS en el archivo .env');
    process.exit(1);
}
https_1.default.createServer(httpsOptions, app).listen(PORT, () => {
    console.log(`Secure server running on https://localhost:${PORT}`);
});
