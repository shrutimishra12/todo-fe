import axios from "axios";
import React, { useEffect, useState } from "react";

const Todo = () => {
  const [todo, setTodo] = useState(""); // stores value
  const [tododata, setTododata] = useState([]); // setter function

  const handleChange = (e: any) => {
    setTodo(e.target.value);
  };

  const handleClick = () => {
    axios
      .post("http://localhost:5000/api/todos", {
        title: todo, // adjust according to backend
        priority: "first task",
      })
      .then((response) => {
        console.log("Todo added:", response.data);
        alert("Todo added successfully!");
        setTodo(""); // clear input
        fetchTodo(); // refresh list
      })
      .catch((error) => {
        console.error("Error adding todo:", error);
      });
  };

  const fetchTodo = () => {
    axios
      .get("http://localhost:5000/api/todos")
      .then((response) => {
        console.log("Fetched todos:", response.data);
        setTododata(response.data);
      })
      .catch((error) => {
        console.error("Error fetching todo:", error);
      });
  };

  useEffect(() => {
    fetchTodo();
  }, []);

  const handleDelete = (id: string) => {
    axios
      .delete(`http://localhost:5000/api/todos/${id}`)
      .then(() => {
        alert("Todo deleted successfully!");
        fetchTodo();
      })
      .catch((error) => {
        console.error("Error deleting todo:", error);
      });
  };

  const handleEdit = (id: string) => {
    const newTitle = prompt("Enter new title:");
    if (!newTitle) return;
    axios
      .put(`http://localhost:5000/api/todos/${id}`, { title: newTitle })
      .then(() => {
        alert("Todo updated successfully!");
        fetchTodo();
      })
      .catch((error) => {
        console.error("Error updating todo:", error);
      });
  };

  const handleComplete=(id:string)=>{
    axios
      .patch(`http://localhost:5000/api/todos/${id}/complete`, { completed: true })  
      .then(() => {
        alert("Todo updated successfully!");
        fetchTodo();
      })
      .catch((error) => {
        console.error("Error updating todo:", error);
      });


  }

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "30px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        boxShadow: "0px 3px 8px rgba(0,0,0,0.1)",
        background: "#fdfdfd",
      }}
    >
      {/* Input Section */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          value={todo}
          onChange={handleChange}
          placeholder="Enter Todo..."
          style={{
            flex: 1,
            padding: "10px",
            border: "1px solid #aaa",
            borderRadius: "8px",
            outline: "none",
          }}
        />
        <button
          onClick={handleClick}
          style={{
            padding: "10px 15px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Add Todo
        </button>
      </div>

      {/* Todo List */}
      {tododata.map((todo: any) => (
        <div
          key={todo._id}
          style={{
            background: "#fff",
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "15px",
            marginBottom: "12px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0px 2px 5px rgba(0,0,0,0.08)",
          }}
        >
          {/* Todo Content */}
          <div>
            <h3 style={{ margin: "0 0 5px 0", color: "#333" }}>{todo.title}</h3>
            {todo.priority && (
              <p style={{ margin: "0", fontSize: "14px", color: "#555" }}>
                Priority: <b>{todo.priority}</b>
              </p>
            )}
            <p
              style={{
                margin: "2px 0",
                fontSize: "14px",
                color: todo.completed ? "green" : "red",
              }}
            >
              Status: {todo.completed ? "Completed ✅" : "Pending ⏳"}
            </p>
            <button  onClick={()=>handleComplete(todo._id)}> Mark as Completed</button>
            <small style={{ fontSize: "12px", color: "#666" }}>
              Created At: {new Date(todo.createdAt).toLocaleString()}
            </small>
          </div>

          {/* Action Buttons (Emoji instead of icons) */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              fontSize: "20px",
              cursor: "pointer",
            }}
          >
            <span
              onClick={() => handleEdit(todo._id)}
              title="Edit"
              style={{ color: "#007bff" }}
            >
              ✏️
            </span>
            <span
              onClick={() => handleDelete(todo._id)}
              title="Delete"
              style={{ color: "#dc3545" }}
            >
              🗑️
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Todo;

