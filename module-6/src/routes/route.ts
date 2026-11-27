
import type { IncomingMessage } from 'http';
import { ServerResponse } from 'http';
import productController from '../controllers/porduct.controller';
const RouteHandler =(req:IncomingMessage,res:ServerResponse)=>{
 const url =req.url;          //url "/" "/home", "/courses"
   const method = req.method; 
   // get ,push , put ;
   
   if (url === "/" && method === "GET") {
    res.writeHead(200,{
        "content-type" : "application/json",
    }); 
    res.end(JSON.stringify({message:"this is the root route"}));
    // console.log("this is the root raout");  
   }
   else if (url?.startsWith("/product")) {
    productController(req,res);
   }
   else if (url?.startsWith("/course")){
    res.writeHead(200,{
        "content-type": "application/json",
    })
    res.end(JSON.stringify({message: " this is course route "}))
   }
   
   else{
    res.writeHead(404,{
        "content-type":"application/json",
    })
    res.end(JSON.stringify({message:"this is not the defined route"}))
    // console.log("this rought is not defined");
   }

}
export default RouteHandler;