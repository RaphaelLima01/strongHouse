import {env} from './config/env.js';
import {buildApp} from './app.js';

const app = await buildApp({logger:true});

try{
    await app.listen({port:env.port, host:'127.0.0.1'});
} catch(err){
    app.log.error(err);
    process.exit(1);
}