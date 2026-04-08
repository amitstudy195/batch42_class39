// import is nothing but the schema, the rules of the data

import mongoose from "mongoose";

// define the schema

const movieSchema = new mongoose.Schema({
    name:{
        type:String,
        required: true
    },

    ratings:{
        type:Number,
        required:true,
        min: 1,
        max: 5
    },
    genre: {
        type: Array
    },

    isActive: {
        type: Boolean
    },
    Comments: [
        {
            value:{
                type:String
            },

            publish:{
                type:Date,
                default:Date.now()
            }
        }
    ]
})

// creating the model or collection
const MovieModel = mongoose.model("2026Movies", movieSchema)


//  const createDoc = async () => {
//     try {
//         // create the new document
//         const M1 = new MovieModel({
//             name:"RRR",
//             ratings:4.5,
//             genre:["action", "adventure"],
//             isActive:false,
//             Comments: [{
//                 value:"That was amazing movie"
//             }]
//         });
//         const M2 = new MovieModel({
//             name:"Bahubali",
//             ratings:4.2,
//             genre:["action", "adventure"],
//             isActive:false,
//             Comments: [{
//                 value:"That was amazing movie"
//             }]
//         });
//         const M3 = new MovieModel({
//             name:"KGF",
//             ratings:4.1,
//             genre:["action", "adventure"],
//             isActive:false,
//             Comments: [{
//                 value:"That was amazing movie"
//             }]
//         });
//         const M4 = new MovieModel({
//             name:"Dangal",
//             ratings:4.5,
//             genre:["action", "adventure"],
//             isActive:false,
//             Comments: [{
//                 value:"That was amazing movie"
//             }]
//         });
//         const M5 = new MovieModel({
//             name:"Pushpa",
//             ratings:3.9,
//             genre:["action", "adventure"],
//             isActive:false,
//             Comments: [{
//                 value:"That was amazing movie"
//             }]
//         });

//         // save the document
//         const result = await MovieModel.insertMany([M1, M2, M3, M4, M5]); // it is going to save the movie in the DB
//         console.log(result);
        
//     } catch (error) {
//         console.log("error saving the document");
        
//     }
// }


//      const allDocs = async () => {
//     try {
//         //example 1: Find all the data in the database
//         //all the data
//         //const result = await MovieModel.find();
//         //console.log(result);

//         // iterate over the data specific data
//         const result = await MovieModel.find();
//         result.forEach((movie) => {
//             console.log(movie.name);
//             console.log(movie.ratings);
//             console.log(movie.genre);
            
//         })
        
//     } catch (error) {
//         console.log(error);
        
//     }
// }

const singleDoc = async () => {
    const result = await MovieModel.findById("69ca85d605ea0a8913e86ce6");
    console.log(result)
    console.log(result.name)
    console.log(result.ratings)
    console.log(result.genre)
    console.log(result.Comments)
}

//how many documents we have
const countDoc = async () => {
    const result1 = await MovieModel.find().countDocuments();
    console.log(result1);
    
}
const getLimitDoc = async () => {
    const result2 = await MovieModel.find().limit(3);
    console.log(result2);
    

}

// Import the model here (assuming it's needed for operations)

// Find one document
const findOneDoc = async (query) => {
    try {
        const result = await MovieModel.findOne(query);
        console.log("Find One Result:", result);
        return result;
    } catch (error) {
        console.log("Error in findOne:", error);
        throw error;
    }
};

// Find by ID and Update
const findByIdAndUpdateDoc = async (id, updateData) => {
    try {
        const result = await MovieModel.findByIdAndUpdate(id, updateData, { new: true });
        console.log("Find By ID and Update Result:", result);
        return result;
    } catch (error) {
        console.log("Error in findByIdAndUpdate:", error);
        throw error;
    }
};

// Find by ID and Delete
const findByIdAndDeleteDoc = async (id) => {
    try {
        const result = await MovieModel.findByIdAndDelete(id);
        console.log("Find By ID and Delete Result:", result);
        return result;
    } catch (error) {
        console.log("Error in findByIdAndDelete:", error);
        throw error;
    }
};
export {singleDoc,countDoc,getLimitDoc,findOneDoc, findByIdAndUpdateDoc, findByIdAndDeleteDoc, MovieModel}