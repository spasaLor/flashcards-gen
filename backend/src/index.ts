import express from "express";
require("dotenv").config({ path: __dirname + "/.env" });
import controller from "./controller/mainController";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: false }));
app.post("/generate", controller.generateFlashcards);
app.post("/save", controller.saveCards);
app.get("/collections/:userId", controller.getCollections);
app.get("/cards/:groupId", controller.getCardsFromCollection);
app.listen(8080, () => console.log("http://localhost:8080"));
