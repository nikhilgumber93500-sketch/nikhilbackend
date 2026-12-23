
const { MongoClient } = require('mongodb');
const url="mongodb+srv://nikhilgumber93500_db_user:jJYlnj3JLdDVTH8Q@cluster0.zpbznhd.mongodb.net";
// const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);
const dbname = "sample_mflix";

async function connectDB() {
    await client.connect();

    console.log("MongoDB Connected Successfully");

    const db = client.db(dbname);

    return db;
}

module.exports = connectDB;
