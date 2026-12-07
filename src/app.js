import path from 'node:path';
import {fileURLToPath} from 'node:url';
import Fastify from 'fastify';
import fastifyStatic from '@fastify/static';

const pastaAtual = path.dirname(fileURLToPath(import.meta.url));
export async function buildApp({logger = false}={}) {
    const app = Fastify({logger});

    await app.register(fastifyStatic, {
        root: path.join(pastaAtual, '../public'),
        index: false,
    });

    app.get('/saude',async () => ({ok : true}));

    app.get('/', (request,reply)=>{
        return reply.type('text/html').sendFile('pages/index.html')
    });

    return app;
    
}