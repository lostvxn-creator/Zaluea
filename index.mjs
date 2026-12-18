import { createBareServer } from '@tomphttp/bare-server-node';
import http from 'node:http';
import nodeStatic from 'node-static';

const bare = createBareServer('/bare/');
const serve = new nodeStatic.Server('Site/');
const server = http.createServer();

server.on('request', (request, response) => {
    if (bare.shouldRoute(request)) {
        bare.routeRequest(request, response);
        return;
    }

    serve.serve(request, response);
});

server.on('upgrade', (req, socket, head) => {
    if (bare.shouldRoute(req)) {
        bare.routeUpgrade(req, socket, head);
        return;
    }

    socket.end();
});

server.listen(process.env.PORT || 8080);
