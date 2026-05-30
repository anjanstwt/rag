import express from "express";
import router from "./routes/index.js";
import http from "http";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const server = http.createServer(app);

app.use(express.json());

app.get('/health', (_req, res) => {
    res.status(200).json({
        status: "ok",
    });
});

app.use("/api/v1", router);

const PORT = 8080;

server.listen(PORT, () => {
    console.log("server started at port: ", PORT);
});