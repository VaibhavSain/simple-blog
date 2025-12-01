import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


function Create() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const createPost = async () => {
    await axios.post("http://localhost:5000/posts", { title: content });
    navigate("/");
  }
  return (
    <div style={{ padding: "20px" }}>
      <h1>Create New Post</h1>
      <input type='text' placeholder='Title' value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: "100%", padding: "10px", marginBottom: "10px" }} />
      <textarea placeholder='Content' value={content} onChange={(e) => setContent(e.target.value)} style={{ width: "100%", height: "200px", padding: "10px" }} />
      <button onClick={createPost}>Publish</button>
    </div>
  )
}

export default Create;
