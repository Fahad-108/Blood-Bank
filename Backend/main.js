import express from 'express'
import cors from'cors'
import { blood } from './blood.js'

const app = express()

app.use(express.json())
app.use(cors())

app.post("/blood", async (req,res)=>{
    try {
        const {name, age, blood_group, location, phone} = req.body

        if(!name || !age || !blood_group || !location || !phone){
            return res.status(404).json({message: "All fields are required!"})
        }

        const addBloodDonar = new blood({
            name, age, blood_group, location, phone
        })

        await addBloodDonar.save()
        res.status(201).json({message: "Blood donar added successfully!"})
    }
    catch(error) {
        res.status(500).send("Error: " + error.message)
    }
})

app.get("/blood", async (req, res)=>{
    try {
        const showBloodDonar = await blood.find()
        res.status(200).json(showBloodDonar)
    }
    catch(error) {
        res.status(500).send("Error: " + error.message)
    }
})

app.put("/blood/:id", async(req,res)=>{
    try { 
        const id = req.params.id
        const {name, age, blood_group, location, phone} = req.body
        await blood.findByIdAndUpdate(id,{
            name, age, blood_group, location, phone
        })
        res.status(200).json({message: "Blood donar updated successfully!"})
    }
    catch(error) {
        res.status(500).send("Error: " + error.message)
    }
})

app.delete("/blood/:id", async(req,res)=>{
    try {
        await blood.findByIdAndDelete(req.params.id)
        res.status(200).json({message: "Blood donar deleted successfully!"})
    }catch(error) {
        res.status(500).send("Error: " + error.message)
    }
})

app.listen(4000)