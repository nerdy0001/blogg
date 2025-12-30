const express = require('express');
const cors = require("cors");
const { connect } = require("mongoose");
const userRoutes = require("./routes/userRoutes");
require("dotenv").config();
const upload = require("express-fileupload");

const {notFound, errorHandler} = require("./middleware/errormiddleware");

const app = express();

// some middleware
app.use(express.json({ extended: true}));
app.use(express.urlencoded({ extended: true}));
app.use(cors({ credentials: true, origin: "http://localhost:3000"}));

app.use(upload());
app.use("/uploads", express.static(__dirname + "/uploads"));

app.use("/api/users", userRoutes);

app.use(notFound);
app.use(errorHandler);

// app.listen(2000, () => console.log(`Server is runnng on port 2000`));
connect(process.env.MONGO_URI)
   .then(
       app.listen(2000, () => 
       console.log(`server runing on port ${process.env.PORT}`)
       )
   )
   .catch((error) => console.log(error));