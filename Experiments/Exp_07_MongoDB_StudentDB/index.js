import { MongoClient } from "mongodb";

// Use MONGO_URI from environment or default to local MongoDB server
const url = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const dbName = "studentDB";
const collectionName = "students";

async function dbConnect() {
  const client = new MongoClient(url);
  try {
    await client.connect();
    console.log("MongoDB connected successfully");

    const db = client.db(dbName);
    await db.command({ ping: 1 });
    console.log(`Database '${dbName}' ping successful.`);

    const collections = await db.listCollections({ name: collectionName }).toArray();

    if (collections.length === 0) {
      await db.createCollection(collectionName);
      console.log(`Collection '${collectionName}' created in '${dbName}'.`);
    } else {
      console.log(`Collection '${collectionName}' already exists in '${dbName}'.`);
    }

    const docCount = await db.collection(collectionName).countDocuments();
    const allCollections = await db.listCollections().toArray();
    console.log("Collections:", allCollections.map((c) => c.name));
    console.log(`Documents in '${collectionName}':`, docCount);
  } catch (error) {
    console.error("Error connecting to MongoDB:", error.message);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

dbConnect();
