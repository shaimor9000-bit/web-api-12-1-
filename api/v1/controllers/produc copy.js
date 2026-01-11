const mongoose=require('mongoose');// קישור לספריית מונגוס



let obj={
    getAllProducts:(req,res)=>{
        const productSchema=new mongoose.Schema({
            pid:Number,
            price:Number,
            pname:String
        });
          
        // כעת ניצור מודל עבור מוצר- שזה החיבור של הסכימה יחד עם הטבלה בבסיס הנתונים
        // הפונקציה מקבלת שני פרמטרים, הראשון שם הטבלה בבסיס הנתונים והשני את הסכימה (תבנית) איתה נעבוד מול הטבלה בבסיס הנתונים
        const Product=mongoose.model('products',productSchema);
        
        
        
        // מבצעים חיפוש של כל המוצרים בטבלת מוצרים ומדפיסים אותם
        Product.find().then((data)=>{
             return res.status(200).json(data);
            
        });
       
    },
    getProductById:(req,res)=>{

        return res.status(200).json({message:`Get Product By Id`});
    },
    updateProductById:(req,res)=>{ // /product/66
        let id=req.params.id;
        return res.status(200).json({message:`update product id ${id} `});
    },
    deleteProductById:(req,res)=>{

        let id=req.params.id;
        return res.status(200).json({message:`Delete product id ${id} `});
    },
    addProduct:(req,res)=>{

        return res.status(200).json({message:`New Product`});
    }
};

module.exports=obj;
 module.exports={
     getAllProducts:(req,res)=>{

         return res.status(200).json({message:`All Products`});
     },
     getProductById:(req,res)=>{

         return res.status(200).json({message:`Get Product By Id`});
     },
     updateProductById:(req,res)=>{ // /product/66
         let id=req.params.id;
         return res.status(200).json({message:`update product id ${id} `});
     },
     deleteProductById:(req,res)=>{

         let id=req.params.id;
         return res.status(200).json({message:`Delete product id ${id} `});
     }
 };