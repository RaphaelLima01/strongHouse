import { buildUsuarioModel } from "./usuario.model.js";
import { buildExercicioModel } from "./exercicio.model.js";
import { buildTreinoModel } from "./treino.model.js";

export function buildModels(prisma) {
  return {
    usuario: buildUsuarioModel(prisma),
    exercicio: buildExercicioModel(prisma),
    treino: buildTreinoModel(prisma),
  };
}
