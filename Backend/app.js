import dns from "dns";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dns.setServers(["8.8.8.8", "1.1.1.1"]);
dns.setDefaultResultOrder("ipv4first");

import connectDB from "./config/Connection.js";

dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});