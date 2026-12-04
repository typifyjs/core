import { createServer as createHttpServer, type Server } from 'node:http';

export function createServer(): Server {
    return createHttpServer();
}
