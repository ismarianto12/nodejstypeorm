import "reflect-metadata";
import express from "express";
import userRoutes from "./routes/userRoutes";
import AppDataSource from "./config/data-source";

const app = express();
app.use(express.json());
app.use("/api", userRoutes);
app.get("/", (req, res) => {
    res.send("Welcome to the API!");
});

AppDataSource.initialize().then(() => {
    console.log("Data Source has been initialized!");
    app.listen(3000, () => console.log("Server running on http://localhost:3000"));
}).catch((err) => {
    console.error("Error during Data Source initialization", err);
});