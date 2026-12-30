import { MongoClient } from "mongodb";

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = "studentDB";
const COLLECTION_NAME = "students";

async function runCrudOperations() {
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    console.log("Connected to MongoDB:", MONGO_URI);

    const db = client.db(DB_NAME);
    const collection = db.collection(COLLECTION_NAME);

    // Clear previous demo entries from this script so repeated runs are predictable
    await collection.deleteMany({ labTag: "exp08" });

    // 1. CREATE: Insert 5 student documents
    const sampleStudents = [
      { rollNumber: 101, name: "Harshit Sharma", email: "harshit.101@example.com", age: 20, branch: "CSE", semester: 3, labTag: "exp08" },
      { rollNumber: 102, name: "Ananya Verma", email: "ananya.102@example.com", age: 21, branch: "CSE", semester: 3, labTag: "exp08" },
      { rollNumber: 103, name: "Karan Singh", email: "karan.103@example.com", age: 19, branch: "IT", semester: 3, labTag: "exp08" },
      { rollNumber: 104, name: "Neha Patel", email: "neha.104@example.com", age: 22, branch: "ECE", semester: 5, labTag: "exp08" },
      { rollNumber: 105, name: "Vikram Joshi", email: "vikram.105@example.com", age: 21, branch: "CSE", semester: 3, labTag: "exp08" }
    ];

    const insertRes = await collection.insertMany(sampleStudents);
    console.log(`Inserted ${insertRes.insertedCount} student documents.`);

    // 2. READ: Query students with age > 20 sorted by rollNumber
    const seniorStudents = await collection
      .find({ labTag: "exp08", age: { $gt: 20 } })
      .sort({ rollNumber: 1 })
      .toArray();
    console.log("\nStudents with age > 20:");
    console.table(seniorStudents.map(({ rollNumber, name, age, branch }) => ({ rollNumber, name, age, branch })));

    // 3. UPDATE: Modify one student's age and semester using $set
    const updateRes = await collection.updateOne(
      { rollNumber: 101, labTag: "exp08" },
      { $set: { age: 21, semester: 4 } }
    );
    console.log(`\nUpdated rollNumber 101 (matched: ${updateRes.matchedCount}, modified: ${updateRes.modifiedCount}).`);

    const updatedStudent = await collection.findOne(
      { rollNumber: 101, labTag: "exp08" },
      { projection: { _id: 0, rollNumber: 1, name: 1, age: 1, semester: 1 } }
    );
    console.log("Verified updated student (findOne + projection):", updatedStudent);

    // 4. DELETE: Remove one student record
    const deleteRes = await collection.deleteOne({ rollNumber: 103, labTag: "exp08" });
    console.log(`Deleted rollNumber 103 (deletedCount: ${deleteRes.deletedCount}).`);

    // Verify final records
    const finalDocs = await collection.find({ labTag: "exp08" }).sort({ rollNumber: 1 }).toArray();
    console.log("\nRemaining records in studentDB.students:");
    console.table(finalDocs.map(({ rollNumber, name, age, branch, semester }) => ({ rollNumber, name, age, branch, semester })));
  } catch (err) {
    console.error("MongoDB CRUD error:", err.message);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

runCrudOperations();
