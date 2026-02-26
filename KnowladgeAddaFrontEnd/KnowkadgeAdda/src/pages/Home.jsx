import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function Home() {

  const [articles,setArticles]=useState([]);
  const [search,setSearch]=useState("");

  useEffect(()=>{
    API.get("/articles")
      .then(res=>setArticles(res.data));
  },[]);

  const filtered=articles.filter(a=>
    a.title.toLowerCase().includes(search.toLowerCase())
  );

  return(
    <>
      <Navbar/>
      <div className="container">
        <h2>All Articles</h2>
        <input placeholder="Search..."
          onChange={e=>setSearch(e.target.value)} />

        {filtered.map(a=>(
          <div key={a.id} className="card">
            <h3><Link to={`/article/${a.id}`}>{a.title}</Link></h3>
            <p>{a.summary}</p>
          </div>
        ))}
      </div>
    </>
  );
}