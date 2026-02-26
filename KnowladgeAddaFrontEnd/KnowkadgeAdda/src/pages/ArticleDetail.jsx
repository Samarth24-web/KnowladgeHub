import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { articleService } from "../services/articleService";

export default function ArticleDetail() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    articleService.getAll().then(data => {
      const found = data.find(a => a.id === parseInt(id));
      setArticle(found);
    });
  }, [id]);

  if (!article) return <p>Loading...</p>;

  return (
    <div>
      <h1>{article.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: article.content }} />
    </div>
  );
}