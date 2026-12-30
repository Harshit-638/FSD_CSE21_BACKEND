// Execute in mongosh using: mongosh --file mongosh_commands.js
const studentDb = db.getSiblingDB("studentDB");

// 1. Insert 5 student documents
studentDb.students.deleteMany({ rollNumber: { $in: [401, 402, 403, 404, 405] } });
studentDb.students.insertMany([
  { rollNumber: 401, name: "Harshit Sharma", email: "harshit.401@example.com", age: 20, branch: "CSE", semester: 3 },
  { rollNumber: 402, name: "Ananya Verma", email: "ananya.402@example.com", age: 21, branch: "CSE", semester: 3 },
  { rollNumber: 403, name: "Karan Singh", email: "karan.403@example.com", age: 19, branch: "IT", semester: 3 },
  { rollNumber: 404, name: "Neha Patel", email: "neha.404@example.com", age: 22, branch: "ECE", semester: 5 },
  { rollNumber: 405, name: "Vikram Joshi", email: "vikram.405@example.com", age: 21, branch: "CSE", semester: 3 }
]);

// 2. Find students older than 20
print("Students with age > 20:");
printjson(studentDb.students.find({ age: { $gt: 20 } }).toArray());

// 3. Update a student record using $set
studentDb.students.updateOne(
  { rollNumber: 401 },
  { $set: { age: 21, semester: 4 } }
);

print("Verified updated student (findOne + projection):");
printjson(
  studentDb.students.findOne(
    { rollNumber: 401 },
    { _id: 0, rollNumber: 1, name: 1, age: 1, semester: 1 }
  )
);

// 4. Delete a student record
studentDb.students.deleteOne({ rollNumber: 403 });

// 5. Display remaining documents
print("Final students collection:");
printjson(studentDb.students.find().toArray());
