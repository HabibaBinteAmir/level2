import type { IncomingMessage, ServerResponse } from "http";
import ProductController from "../controllers/product.controller";

const Routehandler= (req:IncomingMessage,res:ServerResponse)=>{
     const url = req.url;
    const method =req.method;
    if (url==="/"&& method ==="GET") {
        res.writeHead(200,{
            "content-type":"application/json"
        })
       res.end(JSON.stringify({message:"this is the root route welcome!!"}))
       
    }
     else if(url?.startsWith("/product")){
        ProductController(req,res);
        }
    else{
        res.writeHead(404,{
            "content-type":"application/json",
        })
        res.end(JSON.stringify({message:"this is not the route you are looking for 404 Error"}))
        
    }
}
export default Routehandler;