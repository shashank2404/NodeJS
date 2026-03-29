const http = require('http');

const Server = http.createServer((req, res) => {

    if(req.url === '/secretCode'){
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Secret Code Accessed'); 
        return;
    }
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Hello World\n');

});

Server.listen(3000,()=>{
    console.log('Server running');
})