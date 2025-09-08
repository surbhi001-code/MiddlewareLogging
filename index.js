const express=require("express");
const app=express();
const PORT=4000;
app.use((req,res,next)=>{
    console.log(`${req.method} made request to ${req.url}`);
    next();
})
app.route('/products')
.get((req,res)=>{
    res.send("Here is the list of all categories");
})
.post((req,res)=>{
    res.send("A new product has been added");
});
app.route('/categories')
.get((req,res)=>{
    res.send("Here is the list of all categories");
})
.post((req,res)=>{
    res.send("A new category has been created");
})
app.listen(PORT,()=>{
  console.log("Server is startes at:",PORT);
})