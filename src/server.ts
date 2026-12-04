
import http from 'node:http';

function createServer(): http.Server {
    return http.createServer();
}

export default createServer;
