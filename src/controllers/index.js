import { buildAuthController } from './auth.controller.js';

export function buildControllers(models, config) {
  return {
    auth: buildAuthController(models, config),
  };
}