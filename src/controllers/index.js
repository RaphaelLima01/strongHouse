import { buildAuthController } from './auth.controller.js';
import { buildExercicioController } from './exercicio.controller.js';

export function buildControllers(models, config) {
  return {
    auth: buildAuthController(models, config),
    exercicio: buildExercicioController(models),
  };
}