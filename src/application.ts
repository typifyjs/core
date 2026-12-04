
import createServer from './server.js';

class Application {
    private server: ReturnType<typeof createServer>;

    constructor() {
        this.server = createServer();
    }

    listen(port: number) {
        return this.server.listen(port);
    }
}

export default Application;
