import {MongoClient} from "mongodb";
//mongodb atlas connection string
const url = "mongodb+srv://harshitsharma3264_db_user:<db_password>@cluster0.wewa25n.mongodb.net/"
const client = new MongoClient(url);
//database name
const dbname = "fsd";
async function dbConnect(){
    try{
        await client.connect();
        console.log("MongoDB connected successfully");
       
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    };
    }