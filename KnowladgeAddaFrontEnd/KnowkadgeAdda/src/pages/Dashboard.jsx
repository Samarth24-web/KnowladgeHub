import { useEffect, useState } from "react";
import { articleService } from "../services/articleService";

export default function Dashboard() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    articleService.getAll().then(setArticles);
  }, []);

  const deleteArticle = async (id) => {
    await articleService.delete(id);
    setArticles(articles.filter(a => a.id !== id));
  };

  return (
    <div>
      <h2>My Articles</h2>
      {articles.map(a => (
        <div key={a.id}>
          <h3>{a.title}</h3>
          <button onClick={() => deleteArticle(a.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}