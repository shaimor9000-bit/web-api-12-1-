    require('dotenv').config();// הפעלת הפונקציה שמשלבת את משתני הסביבה מתוך הקובץ דוט איאנוי
    const express=require('express');
    const app=express();
    const productRouter=require('./api/v1/routes/product');
    const morgan=require('morgan');
    const mongoose=require('mongoose');// קישור לספריית מונגוס





    // הוספתי תמיכה להזמנות

    // עדכון חדש




    app.use(morgan('dev'));

    app.use(express.json());// הוספת שכבה לטיפול בבקשות עם גוף בקידו של ג'ייסון
    app.use(express.urlencoded());// הוספת שכבה לטיפול בבקשות עם גוף בקשה בקידוד של יואראל אנקודד

    const mongoUser=process.env.MONGO_USER;
    const mongoPass=process.env.MONGO_PASS;
    const mongoServer=process.env.MONGO_SERVER;
    // Connection String - מחרוזת התחברות
    const mongoConnstr=`mongodb+srv://${mongoUser}:${mongoPass}@${mongoServer}/?appName=Ecomm`;
    // פתיחת החיבור לבסיס הנתונים
    mongoose.connect(mongoConnstr).then((stat)=>{

    console.log("Connected to MnogoDB");
    });




    // ניצור סכימה- שזה מבנה עבור מוצר
     const productSchema=new mongoose.Schema({
         pid:Number,
         price:Number,
         pname:String
     });
    
    // // כעת ניצור מודל עבור מוצר- שזה החיבור של הסכימה יחד עם הטבלה בבסיס הנתונים
    // // הפונקציה מקבלת שני פרמטרים, הראשון שם הטבלה בבסיס הנתונים והשני את הסכימה (תבנית) איתה נעבוד מול הטבלה בבסיס הנתונים
     const Product=mongoose.model('products',productSchema);

     Product.deleteOne({pid:8}).then((count)=>{
         console.log('product deleted');
     });
    // // הוספת מוצר חדש
     Product.insertOne({pid:5,price:880,pname:"eggs"});

    // // מבצעים חיפוש של כל המוצרים בטבלת מוצרים ומדפיסים אותם
     Product.find().then((data)=>{
         console.log(data);
     });
    
     //http://localhost:5050/
    app.use('/product',productRouter);




    module.exports=app;