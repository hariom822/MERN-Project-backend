const visitorsmodel = require("../model/visitorsmodel.js");
const usermodel = require("../model/usermodel");
const bcrypt = require("bcrypt");
const nodemailer = require("nodemailer");
const otp=0;
function generateOTP(Lenth=4){
    const chars = "0123456789";
    let OTP ="";
    for(let i=0;i<Lenth;i++){
        OTP += chars.charAt(Math.floor(Math.random() * chars.length));
        
    }
    return OTP;
}

exports.addvisitor = async (req, res) => {
    try{
        const {name,email,phone}=req.body;
        if(!name || !email || !phone){
            return res.status(400).json({message:"all field are required"})
        }
        const password = generateOTP(6);
            const transporter=nodemailer.createTransport({
                service:"gmail",
                auth: {
                    user: process.env.USER_EMAIL,
                    pass: process.env.USER_PASS,
                }
                    });
    const info = await transporter.sendMail({
  from: '"HR Team | Task Manager" <' + process.env.USER_EMAIL + '>',
  to: email,
    subject: "Welcome to Task Manager",
    html: `<h2>Welcome ${name}</h2>
            <p>Your account has been created successfully.</p>
            <p>Your  email is: <strong>${email}</strong></p>
            <p>Your temporary password is: <strong>${password}</strong></p>
            <p>Please login and change your password.</p>`
    });
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
         const existingUser = await usermodel.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"user already exists"})
        }
        
        const existingVisitor = await visitorsmodel.findOne({email});
        if(existingVisitor){
            return res.status(400).json({message:"visitor already exists"})
        }
        const visitor = new visitorsmodel(req.body);
        await visitor.save();
        const userData = {
            name,
            email,
            phone,
            password: hashedPassword,
            role: "visitor"
        };
        const user = new usermodel(userData);
        await user.save();
        res.status(201).json({message:"visitor added successfully",visitor});
    }
    catch(error){
        res.status(400).json({error:error.message})
    }
};
exports.onevisitor = async (req, res) => {
    try{
        const {id} = req.params;
        const visitorData = await visitorsmodel.findById(id).populate("course");
        if(!visitorData){
            return res.status(404).json({message:"visitor not found"})
        }
        res.status(200).json(visitorData);
    }
    catch(error){
        res.status(400).json({error:error.message})
    }
};
exports.allvisitor = async (req, res) => {
    try{
        const allvisitor = await visitorsmodel.find().populate("coures");
        res.status(200).json(allvisitor);
    }
    catch(error){
        res.status(400).json({error:error.message})
    }
};
exports.deletevisitor = async (req, res) => {
    try{
        const {id} = req.params;
        const visitorDelete = await visitorsmodel.findByIdAndDelete(id);
        if(!visitorDelete){
            return res.status(404).json({message:"visitor not found"})
        }
        res.status(200).json({message:"visitor deleted successfully",visitorDelete});
    }
    catch(error){
        res.status(400).json({error:error.message})
    }
};
exports.updatevisitor = async (req, res) => {
    try{
        const {id} = req.params;

        const data = req.body;
        const visitorUpdate = await visitorsmodel.findByIdAndUpdate(id,data,{new:true});
        if(!visitorUpdate){
            return res.status(404).json({message:"visitor not found"})
        }
        res.status(200).json({message:"visitor updated successfully",visitorUpdate});
    }
    catch(error){
        res.status(400).json({error:error.message})
    }
};
exports.activevisitor = async (req, res) => {
    try{
        const {id} = req.params;
        const visitor = await visitorsmodel.findById(id);
        if(!visitor){
            return res.status(404).json({message:"visitor not found"})
        }
        const updated = await visitorsmodel.findByIdAndUpdate(id,{isActive:!visitor.isActive},{new:true});
        res.status(200).json({message:"visitor status updated successfully",updated});
    }
    catch(error){
        res.status(400).json({error:error.message})
    }
};
