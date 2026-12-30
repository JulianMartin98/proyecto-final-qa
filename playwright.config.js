// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  // El sitio a veces responde lento, por eso el timeout es mayor al de defecto (30 s)
  timeout: 90000,
  expect: { timeout: 10000 },

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // El sitio es público y a veces responde 503 por exceso de visitas:
  // se ejecuta de a un test y se reintenta si falla
  retries: 2,
  workers: 1,

  reporter: 'html',

  use: {
    baseURL: process.env.BASE_URL || 'https://automationexercise.com',
    // El sitio identifica sus elementos con data-qa, getByTestId() usa ese atributo
    testIdAttribute: 'data-qa',
    actionTimeout: 30000,

    // Evidencia: captura al final de cada test, video y trace solo si falla
    screenshot: 'on',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
