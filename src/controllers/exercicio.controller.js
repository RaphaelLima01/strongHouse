import * as schemas from '../validators/schemas.js';

export function buildExercicioController({ exercicio }) {
  return {
    listar: () => exercicio.listar(),

    async buscar(request, reply) {
      const { id } = schemas.idParam.parse(request.params);
      const encontrado = await exercicio.buscarPorId(id);
      return encontrado ?? reply.code(404).send({ erro: 'Exercício não encontrado' });
    },

    async criar(request, reply) {
      const dados = schemas.exercicio.parse(request.body);
      const criado = await exercicio.criar(dados);
      return reply.code(201).send(criado);
    },

    async atualizar(request) {
      const { id } = schemas.idParam.parse(request.params);
      const dados = schemas.exercicio.partial().parse(request.body);
      return exercicio.atualizar(id, dados);
    },

    async remover(request, reply) {
      const { id } = schemas.idParam.parse(request.params);
      await exercicio.remover(id);
      return reply.code(204).send();
    },
  };
}