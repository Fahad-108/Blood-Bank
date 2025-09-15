import mongoose from "mongoose";
mongoose.connect("mongodb://localhost:27017/blood_bank")

const bloodSchema = mongoose.Schema({
    name: String,
    age: String,
    blood_group: String,
    location: String,
    phone: String
})

export const blood = mongoose.model("blood", bloodSchema)