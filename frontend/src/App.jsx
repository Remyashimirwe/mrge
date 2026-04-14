import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:3000/comments";

function App() {
  const [comments, setComments] = useState([]);
  const [username, setUsername] = useState("");
  const [comment, setComment] = useState("");

  // GET COMMENTS
  const loadComments = async () => {
    const res = await axios.get(API_URL);
    setComments(res.data);
  };

  // POST COMMENT
  const addComment = async () => {
    await axios.post(API_URL, { username, comment });
    setUsername("");
    setComment("");
    loadComments();
  };

  // UPDATE COMMENT
  const updateComment = async (id) => {
    const newComment = prompt("Enter new comment:");
    await axios.put(`${API_URL}/${id}`, { comment: newComment });
    loadComments();
  };

  // DELETE COMMENT
  const deleteComment = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    loadComments();
  };

  useEffect(() => {
    loadComments();
  }, []);

  return (
      <div className={"flex justify-center items-center h-screen"}>
          <div className={"flex flex-col items-center justify-center bg-gray-800 text-white w-1/2 h-auto p-8 rounded-lg"}>
              <h2 className={"text-4xl font-bold m-4"}>Add Comment</h2>
              <input
                  className={"mb-4 border border-gray-300 p-2 rounded w-1/2"}
                  placeholder="Name"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
              /><br /><br />
              <input
                  className={"mb-4 border border-gray-300 p-2 rounded w-1/2"}
                  placeholder="Comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
              /><br /><br />
              <button onClick={addComment} className={"bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"}>Submit</button>

              <h2 className={"text-2xl font-semibold m-4"}>All Comments</h2>
              {comments.map((c) => (
                  <div key={c._id} className={"mb-4 p-4 border border-gray-300 rounded flex gap-1"}>
                      <strong className={'font-semibold'}>{c.username}:</strong> {c.comment}
                      <button onClick={() => updateComment(c._id)} className={'bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded'}>Edit</button>
                      <button onClick={() => deleteComment(c._id)} className={'bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded'}>Delete</button>
                  </div>
              ))}
          </div>
      </div>
  );
}

export default App;
