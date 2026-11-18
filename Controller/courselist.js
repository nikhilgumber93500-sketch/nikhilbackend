
const db = require('../database/db');

const getcoursedata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("courses");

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


const insertcoursedata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("courses");

        let result = await collection.insertOne(req.body);

        if (result?.acknowledged == true) {
            res.send({
                status: 200,
                message: "Course inserted successfully"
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


const updatecoursedata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("courses");

        let result = await collection.updateOne(
            { id: Number(req.query.id) },
            { $set: req.body }
        );

        if (result.matchedCount > 0) {
            res.send({
                status: 200,
                message: "Course updated successfully"
            });
        }
        else {
            res.send({
                status: 404,
                message: "Course not found"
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


const deletecoursedata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("courses");

        let result = await collection.deleteOne({
            id: Number(req.params.id)
        });

        if (result.deletedCount > 0) {
            res.send({
                status: 200,
                message: "Course deleted successfully"
            });
        }
        else {
            res.send({
                status: 404,
                message: "Course not found"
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


module.exports = {
    getcoursedata,
    insertcoursedata,
    updatecoursedata,
    deletecoursedata
};
