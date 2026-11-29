const express = require("express");
const cors = require("cors");
const dbConnect = require("./config/dbConnect");
const userRoute = require("./routes/userRoutes");
const blogRoute = require("./routes/blogRoutes");
const cloudinaryConfig = require("./config/cloudinaryConfig");
const app = express();
const dotenv = require("dotenv");
dotenv.config();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

app.use("/api/v1", userRoute);
app.use("/api/v1", blogRoute);

app.listen(PORT, () => {
    console.log(`Server Started on Port: ${PORT}`);
    dbConnect();
    cloudinaryConfig();
});

