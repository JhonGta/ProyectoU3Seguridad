import dotenv from 'dotenv';
dotenv.config();

export const config = {
  DB_HOST: process.env.DB_HOST,
  DB_PORT: process.env.DB_PORT,
  DB_USER: process.env.DB_USER,
  DB_PASSWORD: process.env.DB_PASSWORD,
  DB_NAME: process.env.DB_NAME,
  PORT: process.env.PORT,
  HTTPS_KEY_PATH: process.env.HTTPS_KEY_PATH,
  HTTPS_CERT_PATH: process.env.HTTPS_CERT_PATH,
  CAPTCHA_SECRET: process.env.CAPTCHA_SECRET,
  TWOFA_SECRET: process.env.TWOFA_SECRET
};
