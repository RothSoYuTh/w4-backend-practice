import express, { Router } from "express";
import {
    getAllArticles,
    getArticleById,
    createNewArticle,
    updateArticleById,
    deleteArticleById,
}
from '../controllers/articlecontroller.js';
import { articles } from "../models/data.js";


const router = express.Router();

router.get('/', getAllArticles);
router.get('/:id', getArticleById );
router.post('/', createNewArticle);
router.put('/:id', updateArticleById);
router.delete('.:id', deleteArticleById);

export default router;