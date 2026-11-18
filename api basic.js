const express=require('express')
const app=express();
app.use(express.json())
app.get("/getdata",(req,res)=>{
      res.send({
        "status":200,
        "message":"get api data"
      });
})
app.post("/insertdata",(req,res)=>{
      res.send({
        "status":200, 
        "message":req.body
      });
})
app.get("/getteacherdata",(req,res)=>{
      res.send({
        "status":200,
        "message":"get teacher api data"
      });
})

app.put("/updatedata",(req,res)=>{
      res.send({
        "status":200,
        "message":"data updated",
        "data":req.body,
        "condition":req.query.name
      });
})
app.delete("/deletedata/:name",(req,res)=>{
      res.send({
        "status":200,
        "message":"data deleted",
        "condition":req.params.name
      });
})
app.listen(3001,()=>{
    console.log("api is runnin on port 3001")
})
