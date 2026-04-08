import mongoose from "mongoose";

// define the schema

const studentSchema = new mongoose.Schema({
    name: {
        type:String,
        required: true
    },
    email: {
        type:String,
        required: true
    },
    age: {
        type:Number,
        required:true
    }

})

// creating the model or collection
const StudentModel = mongoose.model("2026Students", studentSchema)

const studentDoc = async () => {
    try {
        const S1 = new StudentModel({
            name:"Amit",
            email:"Amit@gmail.com",
            age:25
        })
        const S2 = new StudentModel({
            name:"Himadri",
            email:"himadri@gmail.com",
            age:25
        })

        const result = await StudentModel.insertMany([S1, S2]);
        console.log(result);
        
    } catch (error) {
        console.log("error saving the document");
        
    }
}

export {studentDoc}