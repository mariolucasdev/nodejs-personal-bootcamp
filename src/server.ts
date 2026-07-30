import http from 'node:http'
    
var users = [
    {
      "id": 1,
      "name": "Mário",
      "email": "mario@example.com"
    },
    {
      "id": 2,
      "name": "João",
      "email": "joao@example.com"
    }
]

const server = http.createServer((req, res) => {
    const url = new URL(
        req.url ?? '/',
        `http://${req.headers.host}`
    );
    
    res.setHeader('Content-Type', 'application/json')
    
    // GET /users
    if (req.method === "GET" && url.pathname === "/users") {
        const page = url.searchParams.get('page') ?? '1';
        const limit = url.searchParams.get('limit') ?? '10';
    
        res.statusCode = 200
        
        res.end(JSON.stringify({
            data: users,
            meta: {
                page: Number(page),
                limit: Number(limit)
            }
        }))
        
        
        return
    }
    
    // GET /users/:id
    if(req.method === "GET" && url.pathname.startsWith('/users/')) {
        const userId = url.pathname.split('/')[2]
        
        res.statusCode = 200
        
        let user = users.find(u => u.id === Number(userId))
        
        if(! user) {
            res.statusCode = 404
            
            res.end(JSON.stringify({
                message: "User not found"
            }));
        }
        
        res.end(JSON.stringify(user));

        return;
    }
    
    res.statusCode = 404
    
    res.end(JSON.stringify({
        message: 'Route not found'
    }))
    
})

server.listen(3000, () => {
    console.log('Server running on https://localhost:3000')
})