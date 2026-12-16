import { autenticar } from '../middlewares/auth.js';
import { pagina } from '../controllers/pages.controller.js';

// Login e cadastro: no máximo 10 tentativas por minuto (por IP)
const limiteLogin = { config: { rateLimit: { max: 10, timeWindow: '1 minute' } } };

export async function registrarRotas(app, c) {
  // ---- Páginas ----
  app.get('/', pagina('index.html'));
  app.get('/saude', async () => ({ ok: true }));

  // ---- API ----
  app.register(
    async (api) => {
      api.post('/auth/registro', limiteLogin, c.auth.registrar);
      api.post('/auth/login', limiteLogin, c.auth.login);
      api.post('/auth/logout', c.auth.logout);
      api.get('/auth/eu', { preHandler: autenticar }, c.auth.eu);
    },
    { prefix: '/api' },
  );
}