const express = require("express");
const app = express();
const path = require("path");

app.set("view engine","ejs");
app.use(express.urlencoded({extended : true}));
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));


let port = process.env.PORT || 8080;


app.get("/",(req,res) => {
    res.render("index.ejs");
});

app.get("/about",(req,res) => {
    res.render("about.ejs");
});

app.get("/skills", (req,res) => {
    res.render("skills.ejs");
});

app.get("/experience", (req,res) => {
    res.render("experience.ejs");
});

app.get("/projects", (req,res) => {
    res.render("projects.ejs");
});

app.get("/contact", (req,res) => {
    res.render("contact.ejs");
});

app.listen(port,(req,res) => {
    console.log("app is listening at port 8080");
});
