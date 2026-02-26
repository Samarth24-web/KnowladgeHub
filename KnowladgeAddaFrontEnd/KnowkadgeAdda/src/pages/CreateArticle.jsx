import { useState } from "react";
import Editor from "../components/Editor";
import { articleService } from "../services/articleService";
import { useNavigate } from "react-router-dom";

export default function CreateArticle() {
  const navigate = useNavigate();
  const [article, setArticle] = useState({
    title: "",
    content: "",
    category: "",
  });

  const save = async () => {
    await articleService.create(article);
    navigate("/");
  };

  const improve = async () => {
    const improved = await articleService.improve(article.content);
    setArticle({ ...article, content: improved });
  };

  return (
    <div>
      <h2>Create Article</h2>

      <input
        placeholder="Title"
        onChange={(e) => setArticle({ ...article, title: e.target.value })}
      />

      <input
        placeholder="Category"
        onChange={(e) => setArticle({ ...article, category: e.target.value })}
      />

      <Editor
        value={article.content}
        onChange={(val) => setArticle({ ...article, content: val })}
      />

      <button onClick={improve}>Improve with AI</button>
      <button onClick={save}>Publish</button>
    </div>
  );
}