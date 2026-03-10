import express from "express";
import categoriesController from "../controllers/categoriesController.js";

const router = express.Router();

/* GET home page. */
router.get("/", categoriesController.plantCategoriesGet);

export default router;
