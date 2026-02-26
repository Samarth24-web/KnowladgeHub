import { Link } from "react-router-dom";

export default function ArticleCard({ article }) {
  return (
    <div style={styles.card}>
      <h3>{article.title}</h3>
      <p>{article.summary}</p>
      <small>{article.category}</small>
      <br />
      <Link to={`/article/${article.id}`}>Read More</Link>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    padding: "15px",
    margin: "10px",
    borderRadius: "8px",
  },
};