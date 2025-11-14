import express from 'express';
import dotenv from 'dotenv';
import connectDB from './mongodb.js';
import userModel from './usermodel.js';

dotenv.config();

connectDB();

const app = express();

app.get('/', (req,res)=>{
    res.send('Hello world');
})

app.get('/create', async (req,res)=>{
  let createduser = await userModel.create({
    name: "messi",
    username: "leo messi",
    email: "messi@gmail.com"
    })

    res.send(createduser);
})


app.get('/update', async (req,res)=>{
    let updateduser = await userModel.findOneAndUpdate({name: "kamesh"}, {username: "kamesh chaudhary"}, {new: true })
    res.send(updateduser);
})

app.get('/read', async (req, res) =>{
    let user = await userModel.find();
    res.send(user);
})


app.get('/delete', async (req, res) =>{
    let user = await userModel.findOneAndDelete({username: "kamesh chaudhary"});
    res.send(user);
})

app.listen(3000)