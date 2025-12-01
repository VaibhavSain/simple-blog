import React from 'react';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
function Home() {
  const [posts, setPosts] = useState([]);


  useEffect(() => {
    axios.get("http://localhost:5000/posts")
      .then(res => setPosts(res.data));
  }, []);
  return (
    <div style={{ padding: "20px" }}>
      <h1>Simple Blog</h1>
      <Link to="/create">Create Post</Link>

      {
        posts.map(post => (
          <div key={post._id} style={{ marginTop: "20px" }}>
            <h2>{post.title}</h2>
            <p>{post.content.substring(0, 150)}...</p>
            <Link to={`/post/${post._id}`}>Read More</Link>
          </div>
        ))
      }
    </div>
  )
}

export default Home;