import { autenticar, autorizar } from '../middlewares/auth.js';
import { pagina } from '../controllers/pages.controller.js';

// Login e cadastro: no máximo 10 tentativas por minuto (por IP)
const limiteLogin = { config: { rateLimit: { max: 10, timeWindow: '1 minute' } } };

// Primeiro exige login, depois exige perfil ADMIN ou PERSONAL
const staff = [autenticar, autorizar('ADMIN', 'PERSONAL')];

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

      api.get('/exercicios', { preHandler: autenticar }, c.exercicio.listar);
      api.get('/exercicios/:id', { preHandler: autenticar }, c.exercicio.buscar);
      api.post('/exercicios', { preHandler: staff }, c.exercicio.criar);
      api.patch('/exercicios/:id', { preHandler: staff }, c.exercicio.atualizar);
      api.delete('/exercicios/:id', { preHandler: staff }, c.exercicio.remover);
    },
    { prefix: '/api' },
  );
}