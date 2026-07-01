const express = require("express");
const mongoose = require("mongoose");

const app = express();


mongoose.connect("mongodb://127.0.0.1:27017/mydb")
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.log(err));

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

const messageSchema = new mongoose.Schema({
    text: String
});


const Message = mongoose.model("Message", messageSchema);

app.get("/", async (req, res) => {

    const messages = await Message.find();

    res.render("index", { messages });

});


app.post("/save", async (req, res) => {

    await Message.create({
        text: req.body.text
    });

    res.redirect("/");

});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});