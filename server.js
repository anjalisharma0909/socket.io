import app from "./src/app.js"
import { createServer} from "http"
import { Server } from "socket.io"

const httpServer = createServer(app);
const io = new Server(httpServer, { /* options */ });
 
io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // single user event ko listen karega
    socket.on("disconnect", (msg) => {  
        console.log("User disconnected")
        console.log(msg)
        io.emit("abc",msg) // ye msg sabko send karega
    });
});


httpServer.listen(3000, () => {
    console.log("server is running on port 3000")
})
// this whole code is for seeting the express server and socket.io server run together 