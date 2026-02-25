const visitorsmodel = require("../model/visitorsmodel.js");
const studentmodel = require("../model/studentmodel");
const usermodel = require("../model/usermodel");
const feeshmodel = require("../model/feeshmodel");
const uploadimage = require("../utility/cloudnary.js").uploadImage;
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
  from: `"HR Team | Task Manager" <${process.env.USER_EMAIL}>`,
  to: email,
  subject: "Welcome to Task Manager 🎉",
  html: `
  <div style="font-family: Arial, sans-serif; background-color: #f4f6f9; padding: 30px;">
    
    <div style="max-width: 600px; margin: auto; background: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 5px 15px rgba(0,0,0,0.1);">
      
      <div style="background: #4f46e5; color: #ffffff; padding: 20px; text-align: center;">
        <h2 style="margin: 0;">Welcome to Task Manager</h2>
      </div>
      
      <div style="padding: 25px; color: #333;">
        <h3>Hello ${name}, 👋</h3>
        
        <p>
          We’re excited to inform you that your visitor profile has been successfully created in our system.
        </p>

        <p>
          You can now access the platform using your registered email:
        </p>

        <p style="font-size: 16px;">
          <strong>Email:</strong> ${email}
        </p>

        <p>
          For security reasons, we do not send passwords via email. 
          Please use the login page to access your account or reset your password if needed.
        </p>

        <p>
          If you have any questions, feel free to contact our support team.
        </p>

        <p style="margin-top: 30px;">
          Best Regards,<br/>
          <strong>HR Team</strong><br/>
          Task Manager
        </p>
      </div>

      <div style="background: #f3f4f6; padding: 15px; text-align: center; font-size: 12px; color: #777;">
        © ${new Date().getFullYear()} Task Manager. All rights reserved.
      </div>

    </div>
  </div>
  `
});

        const existingVisitor = await visitorsmodel.findOne({email});
        if(existingVisitor){
            return res.status(400).json({message:"visitor already exists"})
        }
        const visitor = new visitorsmodel(req.body);
        await visitor.save();
       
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
        const allvisitor = await visitorsmodel.find()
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
        res.status(400).json({error:error.message});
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

exports.convertstudent = async (req, res) => {
    console.log(">>>convertstudent called with data:", req.body);
  try {
    const { id } = req.params;
    const studentdata = req.body.studentdata || req.body;
    
    const {
      courseprice,
      paymenttype,
      paymentmode,
      amountpaid,
      duedate,
      course,
      batch,
      city,
      pincode,
      state,
      gender
    } = studentdata;
    const image = req.files;
    console.log("image path:", image);
    const profileimage = await uploadimage(image);
    console.log("image path:", profileimage[0].url);
    const visitor = await visitorsmodel.findById(id);
    if (!visitor) {
      return res.status(404).json({ message: "Visitor not found" });
    }
  console.log(">>>visitor data:", visitor);
    
    let user = await usermodel.findOne({
      email: visitor.email
    });

    // If user already exists, update it instead of creating new one
    if (user) {
      console.log(">>>user already exists, updating existing user");
      user = await usermodel.findByIdAndUpdate(
        user._id,
        {
          name: visitor.name,
          email: visitor.email,
          phone: visitor.phone,
          role: "student"
        },
        { new: true }
      );
    } else {
      console.log(">>>creating new user");

      const password = generateOTP(6);
       const transporter=nodemailer.createTransport({
                service:"gmail",
                auth: {
                    user: process.env.USER_EMAIL,
                    pass: process.env.USER_PASS,
                }
                    });
       const remainingAmount = courseprice - amountpaid;

const info = await transporter.sendMail({
  from: `"HR Team | Task Manager" <${process.env.USER_EMAIL}>`,
  to: visitor.email,
  subject: "🎓 Congratulations! You Are Now Enrolled as a Student",
  html: `
  <div style="font-family: Arial, sans-serif; background-color: #f4f6f9; padding: 30px;">
    
    <div style="max-width: 600px; margin: auto; background: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 5px 15px rgba(0,0,0,0.1);">
      
      <!-- Header -->
      <div style="background: #16a34a; color: #ffffff; padding: 20px; text-align: center;">
        <h2 style="margin: 0;">Welcome to Task Manager 🎓</h2>
      </div>
      
      <!-- Body -->
      <div style="padding: 25px; color: #333;">
        
        <h3>Hello ${visitor.name}, 👋</h3>
        
        <p>
          We are pleased to inform you that you have been successfully converted from a Visitor to a <strong>Student</strong> in our system.
        </p>

        <hr style="margin: 20px 0;" />

        <h4>🔐 Login Details</h4>
        <p><strong>Email:</strong> ${visitor.email}</p>
        <p><strong>Temporary Password:</strong> ${password}</p>
        <p style="color: #dc2626;">
          For security reasons, please login and change your password immediately.
        </p>

        <hr style="margin: 20px 0;" />

        <h4>💰 Fee Details</h4>
        <p><strong>Total Course Fee:</strong> ₹${courseprice}</p>
        <p><strong>Amount Paid:</strong> ₹${amountpaid}</p>
        <p><strong>Remaining Fee:</strong> ₹${remainingAmount}</p>
        <p><strong>Payment Type:</strong> ${paymenttype}</p>
        <p><strong>Payment Mode:</strong> ${paymentmode}</p>

        ${
          duedate
            ? `<p><strong>Due Date:</strong> ${new Date(duedate).toLocaleDateString()}</p>`
            : ""
        }

        <div style="text-align: center; margin: 30px 0;">
          <a href="http://localhost:5173/login"
             style="background: #16a34a; color: #fff; padding: 12px 25px;
                    text-decoration: none; border-radius: 6px; font-weight: bold;">
            Login Now
          </a>
        </div>

        <p>
          If you have any questions regarding your enrollment or fees,
          please contact our support team.
        </p>

        <p style="margin-top: 30px;">
          Best Regards,<br/>
          <strong>HR Team</strong><br/>
          Task Manager
        </p>
      </div>

      <!-- Footer -->
      <div style="background: #f3f4f6; padding: 15px; text-align: center; font-size: 12px; color: #777;">
        © ${new Date().getFullYear()} Task Manager. All rights reserved.
      </div>

    </div>
  </div>
  `
});
      const hashedPassword = await bcrypt.hash(password, 10);

      user = await usermodel.create({
        name: visitor.name,
        email: visitor.email,
        phone: visitor.phone,
        password: hashedPassword,
        role: "student"
      });
      
    }
   console.log(">>>user created/updated:", batch);
    // const {batch}=req.body;
    const student = await studentmodel.create({
      visitorId: visitor._id,
      batch:null,
      course:course,
      user: user._id,
      city:city,
      pincode:pincode,
      state:state,
      gender:gender,
      profileimage: profileimage[0].url
    });

    const paid = Number(amountpaid) || 0;
    const price = Number(courseprice) || 0;
    const remainingamount = price - paid;

    // Use visitor's course if not provided in request
    // const finalCourse = course || visitor.coures;
    
    const feesData = {
      student: student._id,
    //   course: finalCourse,
      courseprice: price,
      paymenttype,
      paymentmode,
      amountpaid: paid,
      remainingamount,
      status: paid === price ? "paid" : paid > 0 ? "partial" : "unpaid",
      duedate
    };
    
    // Only add batch if provided
    if (batch) {
      feesData.batch = batch;
    }
    
    await feeshmodel.create(feesData);

    await visitorsmodel.findByIdAndUpdate(id, {
      status: "converted",
      isActive: false
    });

    res.status(200).json({
      message: "Visitor converted successfully",
      data: { user, student }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: error.message
    });
  }
};

