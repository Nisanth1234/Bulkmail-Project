require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const nodemailer = require("nodemailer");

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGODB_PASS)
.then(() => {
    console.log("DB connected...");
})
.catch((err) => {
    console.log("Failed to connect", err);
});

app.post("/sendmail", async function(req, res) {

    const msg = req.body.msg;
    const emailList = req.body.emailList;

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    try {

        for(let i = 0; i < emailList.length; i++) {

            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: emailList[i],
                subject: "A message from bulkmail",
                text: msg
            });

            console.log("Email sent successfully: " + emailList[i]);
        }

        res.send(true);

    } catch(error) {

        console.log(error);
        res.send(false);

    }

});

const PORT = process.env.PORT || 5000;

app.listen(PORT, function() {
    console.log("Server started.....");
});