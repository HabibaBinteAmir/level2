import { createServer, IncomingMessage, Server, ServerResponse } from 'http';
import Routehandler from './routes/route';
 
const app:Server = createServer((req:IncomingMessage,res:ServerResponse)=>{
     
      Routehandler(req,res);
    
})
app.listen(5002,()=>{
    console.log("server is listening ");
    
});
