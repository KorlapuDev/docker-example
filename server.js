import express from "express";
import cors from "cors";
import apiRoutes from "./routes/api.js";

const app = express();

app.use(cors());
app.use(express.json()); // For JSON body
app.use(express.urlencoded({ extended: true })); // For form-data

// Main route prefix
app.use("/api", apiRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
