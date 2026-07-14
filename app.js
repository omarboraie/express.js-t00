const express = require("express");
const bcrypt = require("bcrypt");
const port = 8000;
const app = express();
const users = [];
app.use(express.json());

app.post('/register', async (req,res)=>{
    try{
        const {email,password} = req.body;
        const userExist = users.find((user) => user.email == email);
        if(userExist){
            res.status(400).send("Wrong Input");
            return;
        }
        const hashedPassword = await bcrypt.hash(password,10);
        users.push({email , password:hashedPassword});
        res.status(201).send("Registered Successfully");
        return;
    }
    catch(err){
        console.log({err})
    }
})


app.post('/login',async (req,res)=>{
    try{
    const {email,password} = req.body;
    const userExist = users.find((user) => user.email == email);
    console.log(userExist)
        if(!userExist){
            res.status(400).send("Wrong Input");
            return;
        }
    if(await bcrypt.compare(password,userExist.password)){
        res.status(202).send("Login Done")
        return;
        };
    res.status(401).send("Not Authorized");
    return;
    }
    catch(err){
        console.log({err});
    }
})

app.listen(port,()=>{
    console.log("Server is runing...");
})