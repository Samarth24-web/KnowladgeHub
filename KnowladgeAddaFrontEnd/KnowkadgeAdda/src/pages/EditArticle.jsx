import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

export default function EditArticle() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    API.get("/articles")
      .then(res => {
        const article = res.data.find(a => a.id == id);
        if (article) {
          setTitle(article.title);
          setContent(article.content);
        }
      });
  }, [id]);

  const update = async () => {
    await API.put(`/articles/${id}`, {
      title,
      content,
      category: "Tech",
      tags: "updated"
    });

    navigate("/home");
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h2>Edit Article</h2>

        <input
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
        />

        <ReactQuill value={content} onChange={setContent} />

        <button onClick={update}>Update</button>
      </div>
    </>
  );
}