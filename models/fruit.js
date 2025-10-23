const mongoose = require('mongoose');

const fruitSchema = new mongoose.Schema({ //creates the schema
  name: String,
  isReadyToEat: Boolean,
});

const Fruit = mongoose.model("Fruit", fruitSchema); // creates the  model from the imports schema above

module.exports = Fruit; //makes it avalible to import to other files to use
