import express from "express";
import connectDB from "./db/connectDB.js";
// import { createDoc } from "./model/Movie.js";
import { studentDoc } from "./model/Student.js";
// import { allDocs } from "./model/Movie.js";
import { singleDoc,countDoc,getLimitDoc,findOneDoc, findByIdAndDeleteDoc, findByIdAndUpdateDoc } from "./model/Movie.js";

const app = express();
const port = 5004;
const DATABASE_URL ="mongodb://localhost:27017/30thMarch2026";

// Middleware
app.use(express.json());

// call the connectdb method
connectDB(DATABASE_URL);

// Example usage of the new functions
// findOneDoc({ name: "RRR" }); // Find one movie by name
// findByIdAndUpdateDoc("69ca85d605ea0a8913e86ce6", { ratings: 5.0 }); // Update ratings
// findByIdAndDeleteDoc("69ca85d605ea0a8913e86ce6"); // Delete by ID

// create & save the document
// createDoc();
// studentDoc();
// allDocs();
singleDoc();
countDoc();
getLimitDoc();
findOneDoc();
findByIdAndUpdateDoc();
findByIdAndDeleteDoc();

app.listen(port, ()=>{
    console.log("Server is running at localhost:5004");
    
})