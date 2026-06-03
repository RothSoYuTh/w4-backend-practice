import { articles } from "../models/data.js";

// all articles
const getAllArticles = (req, res) =>{
    res.status(200).json(articles);
}

// a single article
const getArticleById = (req, res) =>{
    const id = req.params.id;
    const article = articles.find(article => article.id == parseInt(id));
    if(!article)return res.status(404).json({error: `article${id} is not found!`});
    res.status(200).json(article);
}

const createNewArticle = (req, res) =>{
    const {title, content, journalistid, categoryid} = req.body;
    if(!title || !content || !journalistid || !categoryid)return res.status(400).json({error: `fields are require to create article.`});
    const newArticle = {
        id: articles.length + 1,
        title,
        content,
        journalistid,
        categoryid
    }

    articles.push(newArticle);
    res.status(201).json(newArticle);
}


// update article by id
const updateArticleById = (req, res) => {
    const id = parseInt(req.params.id);
    const index = articles.findIndex(article => article.id == parseInt(id));
    if(index == -1)return res.status(404).json({error: `article${id} is not found!`});

    articles[index] = {...articles[index], ...req.body};
    res.status(200).json(articles[index]);

}

// delete article by id 
 const deleteArticleById = (req, res) => {
  const index = articles.findIndex((a) => a.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Article not found" });
  articles.splice(index, 1);
  res.status(204).send();
};

export  {
    getAllArticles,
    getArticleById,
    createNewArticle,
    updateArticleById,
    deleteArticleById,
};