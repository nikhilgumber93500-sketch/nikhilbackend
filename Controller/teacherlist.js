const db = require('../database/db');
const getteacherdata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("teacher");

        let result = await collection.find({}).toArray();

        res.send({
            status: 200,
            message: result
        });
    }
    catch (error) {
        res.send({
            status: 400,
            message: "Something went wrong " + error
        });
    }
};

const insertteacherdata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("teacher");

        let result = await collection.insertOne(req.body);

        if (result.acknowledged == true) {
            res.send({
                status: 200,
                message: "Teacher inserted successfully"
            });
        }
        else {
            res.send({
                status: 400,
                message: "Please try again later"
            });
        }
    }
    catch (error) {
        res.send({
            status: 400,
            message: "Something went wrong " + error
        });
    }
};
const updateteacherdata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("teacher");

        let result = await collection.updateOne(
            { name: req.query.name },
            { $set: req.body }
        );

        if (result.matchedCount > 0) {
            res.send({
                status: 200,
                message: "Teacher updated successfully"
            });
        }
        else {
            res.send({
                status: 404,
                message: "Teacher not found"
            });
        }
    }
    catch (error) {
        res.send({
            status: 400,
            message: "Teacher not updated " + error
        });
    }
};

const deleteteacherdata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("teacher");

        let result = await collection.deleteOne({
            name: req.params.name
        });

        if (result.deletedCount > 0) {
            res.send({
                status: 200,
                message: "Teacher deleted successfully"
            });
        }
        else {
            res.send({
                status: 404,
                message: "Teacher not found"
            });
        }
    }
    catch (error) {
        res.send({
            status: 400,
            message: "Teacher not deleted " + error
        });
    }
};


module.exports = {  getteacherdata, insertteacherdata,updateteacherdata, deleteteacherdata};
