const express = require('express');
const { createServer } = require('node:http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = createServer(app);
const io = new Server(server);

const root = path.dirname(require.main.filename);
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(root, 'public','index.html'));
});

io.on('connection', (socket) => {
  console.log('a user connected:', socket.id);
    socket.on('room_name',(room_name)=>{
        socket.join(room_name);
        console.log(`Socket id ${socket.id} has joined the room ${room_name} `)
    })
    socket.on('sendToRoom',({room,message})=>{
        console.log('room : ', room , ' message : ',message)
        io.to(room).emit("roomMessage",message);
        })
    socket.on('leave',(room)=>{
        socket.leave(room);
        console.log('room left')
    })
  
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});