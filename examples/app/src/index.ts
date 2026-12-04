import Typify from '@typifyjs/core';

const app = new Typify();

const server = app.listen(8000);

server.on('listening', () => {
    console.log('Typify server running on port 8000');
});