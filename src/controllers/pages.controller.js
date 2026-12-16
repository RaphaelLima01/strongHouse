// Entrega as páginas HTML (a "View"). Os dados chegam depois, via fetch na API.
export const pagina = (arquivo) => (request, reply) =>
  reply.type('text/html').sendFile(`pages/${arquivo}`);