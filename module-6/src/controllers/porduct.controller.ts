import type { IncomingMessage, ServerResponse } from "http";
import { ProductService } from "../service/product.service";

const productController =(req:IncomingMessage,res:ServerResponse)=>{

        const url =req.url;
        const method =req.method;

        if (url==="/product"&& method==="GET") {
            const product =


            ProductService();
             res.writeHead(200,{
        "content-type":"application/json",
     })
     res.end(JSON.stringify({message: "product retrived ",
        data:product
     }))
        }


  
}
export default productController; 