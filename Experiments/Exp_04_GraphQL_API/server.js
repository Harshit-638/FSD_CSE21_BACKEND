const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Sample student data
let nextId = 4;
const students = [
  { id: 1, name: "Amit", age: 20 },
  { id: 2, name: "Riya", age: 21 },
  { id: 3, name: "Rahul", age: 22 }
];

// Create GraphQL Schema
const schema = buildSchema(`
  type Student {
    id: Int
    name: String
    age: Int
  }

  type Query {
    hello: String
    name(id: Int): String
    getStudents: [Student]
    getStudent(id: Int): Student
  }

  type Mutation {
    addStudent(name: String!, age: Int!): Student
    updateStudent(id: Int!, name: String, age: Int): Student
    deleteStudent(id: Int!): Boolean
  }
`);

// Resolver functions
const root = {
  hello: () => {
    return "Welcome to GraphQL API";
  },

  getStudents: () => {
    return students;
  },

  getStudent: (args) => {
    return students.find(s => s.id === args.id);
  },

  name: (args) => {
    const student = students.find(s => s.id === args.id);
    return student ? student.name : null;
  },

  addStudent: ({ name, age }) => {
    const newStudent = { id: nextId++, name, age };
    students.push(newStudent);
    return newStudent;
  },

  updateStudent: ({ id, name, age }) => {
    const student = students.find(s => s.id === id);
    if (!student) return null;
    if (name !== undefined) student.name = name;
    if (age !== undefined) student.age = age;
    return student;
  },

  deleteStudent: ({ id }) => {
    const idx = students.findIndex(s => s.id === id);
    if (idx === -1) return false;
    students.splice(idx, 1);
    return true;
  }
};

app.get('/', (req, res) => {
  res.json({ message: "GraphQL API is running", endpoint: "/graphql" });
});

// GraphQL endpoint
app.use('/graphql', graphqlHTTP({
  schema: schema,
  rootValue: root,
  graphiql: true
}));

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
