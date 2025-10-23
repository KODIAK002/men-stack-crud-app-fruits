// Here is where we import modules
// We begin by loading Express
const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose')
const methodOverride = require("method-override"); // new // NEED THESE TO BE ABLE TO USE PUT AND DELETE REQUESTS
const morgan = require("morgan"); //new // NEED THESE TO BE ABLE TO USE PUT AND DELETE REQUESTS
const app = express();

//MIDDLEWARE
app.use(express.urlencoded({ extended: false })); // middleware that allows requests(POSTS) to be turned into javascript object so database can read the data
app.use(methodOverride("_method")); // new
app.use(morgan("dev")); //new

//Import for the models
// Import the Fruit model
const Fruit = require("./models/fruit.js");

mongoose.connect(process.env.MONGODB_URI);
// log connection status to terminal on start
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});


// //Home Page Basic Setup
// app.get("/", async (req, res) => {
//   res.send("hello, friend!");
// });


// GET / This is the route created to take you to the landing(home) page
app.get("/", async (req, res) => {
  res.render("index.ejs");
});

// GET /fruits/new - Route to take you to the create a page for a new fruit
app.get("/fruits/new", async (req, res) => {
  res.render("fruits/new.ejs");
});

app.get("/fruits/:fruitId/edit", async (req, res) => {
  const foundFruit = await Fruit.findById(req.params.fruitId);
  console.log(foundFruit);
  res.render("fruits/edit.ejs", {
    fruit: foundFruit,
  })
});

//Route to go to a specific fruit page based on id
app.get("/fruits/:fruitId", async (req, res) => {
  const foundFruit = await Fruit.findById(req.params.fruitId);//mongoose method that allows you to search the database for a specific record based on id
  res.render("fruits/show.ejs", {
     fruit: foundFruit
    });
});

//Uses the delete requests by lisntieng for delete request form the froute fruits/:fruitId
app.delete("/fruits/:fruitId", async (req, res) => {
  await Fruit.findByIdAndDelete(req.params.fruitId);
  res.redirect("/fruits");
});

app.put("/fruits/:fruitId", async (req, res) => {
  // Handle the 'isReadyToEat' checkbox data
  if (req.body.isReadyToEat === "on") {
    req.body.isReadyToEat = true;
  } else {
    req.body.isReadyToEat = false;
  }

  // Update the fruit in the database
  await Fruit.findByIdAndUpdate(req.params.fruitId, req.body);

  // Redirect to the fruit's show page to see the updates
  res.redirect(`/fruits/${req.params.fruitId}`);
});

app.get("/fruits", async (req, res) => {
  const allFruits = await Fruit.find();
  console.log(allFruits); // log the fruits!
  res.render("fruits/index.ejs", {
    fruits: allFruits
    });
});

// POST /fruits - sends the data from the create fruit page
app.post("/fruits", async (req, res) => {
  if (req.body.isReadyToEat === "on") {
    req.body.isReadyToEat = true;
  } else {
    req.body.isReadyToEat = false;
  }
  await Fruit.create(req.body);
  res.redirect("/fruits"); // redirect to index fruits
});

// Setup to have it know which port to operate on and setup database connection so we can speak to it
app.listen(3000, () => {
  console.log('Listening on port 3000');
});
