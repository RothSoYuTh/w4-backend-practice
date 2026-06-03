import express, { json } from "express";
import { articles } from "./models/data.js";
import articleRoute from "./routes/articleRoute.js";
import JournalistRoute from "./routes/journalistRoute.js";
import categoryRoute from "./routes/categoryRoute.js";


const app = express();

const PORT = 3000;

app.use(express.json());

app.use("/articles", articleRoute);
app.use("/journalists", JournalistRoute);
app.use("/categories", categoryRoute);

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
