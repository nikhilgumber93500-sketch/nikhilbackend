const db=require('../database/db')

async function getstudentdata (req, res) {
    try 
    {
       let database = await db();
      let collection=database.collection("student")
      let result=await collection.find({}).toArray()
                res.send({
            "status": 200,
            "message":result
        });
    }
    catch(error)
    {
           res.send({
            "status": 400,
            "message":"something went wrong"+ error
        });
    }
}



const insertstudentdata= async(req, res) => {
try{

   let database = await db();
      let collection=database.collection("student")
      let result=await collection.insertOne(req.body)
      if(result?.acknowledged==true)
      {
    res.send({
    "status": 200,
    "message": "record is inserted succesfully",
  });
}
else{
   res.send({
    "status": 400,
    "message": "please try again later",
  });
}
}
catch{
    res.send({
    "status": 400,
    "message": "Somethings went  wrong" +req.body  ,
  });
}
}
const updatestudentdata= async(req, res) => {
 try{
     let database = await db();
        let collection = database.collection("student");
        let result = await collection.updateOne({
           name: req.query.name},
{$set: req.body 
        });
        if (result.modifiedCount > 0) {
            res.send({
                status: 200,
                message: "Student update successfully"
            });
        }
        else {
            res.send({
                status: 404,
                message: "Student not found"
            });
        }
}
catch{
     res.send({
    "status": 400,
    "message": "Student not  updated successfull"+error,
    "data": req.body,
    "condition": req.query.name
  });
}
}
const deletestudentdata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("student");
        let result = await collection.deleteOne({
            name: req.params.name
        });
        if (result.deletedCount > 0) {
            res.send({
                status: 200,
                message: "Student deleted successfully"
            });
        }
        else {
            res.send({
                status: 404,
                message: "Student not found"
            });
        }
    }
    catch (error) {
        res.send({
            status: 400,
            message: "Something went wrong " + error
        });
    }
}


module.exports={getstudentdata,insertstudentdata,updatestudentdata,deletestudentdata}