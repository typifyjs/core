import type { Server } from 'node:http';
import { createServer } from '../server/index.js';

export class Application {
    private readonly server: Server;

    constructor() {
        this.server = createServer();
    }

    listen(port: number): Server {
        return this.server.listen(port);
    }
}
