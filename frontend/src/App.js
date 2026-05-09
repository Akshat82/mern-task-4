import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [user, setUser] = useState("");

  // Todo States
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Register User
  const registerUser = async () => {

    try {

      await axios.post(
        "http://localhost:5000/register",
        {
          name,
          email,
          password
        }
      );

      alert("User Registered Successfully");

      setIsLogin(true);

    } catch (error) {

      alert("Registration Failed");

    }
  };

  // Login User
  const loginUser = async () => {

    try {

      await axios.post(
        "http://localhost:5000/login",
        {
          email,
          password
        }
      );

      setUser("Akshat Raj");

      alert("Login Successful");

    } catch (error) {

      alert("Invalid Credentials");

    }
  };

  // Logout
  const logout = () => {

    setUser("");

  };

  // Add Task
  const addTask = () => {

    if (task.trim() === "") return;

    setTasks([...tasks, task]);

    setTask("");

  };

  // Delete Task
  const deleteTask = (index) => {

    const updatedTasks = tasks.filter(
      (_, i) => i !== index
    );

    setTasks(updatedTasks);

  };

  // Edit Task
  const editTask = (index) => {

    const updatedTask = prompt(
      "Edit Task",
      tasks[index]
    );

    if (updatedTask !== null) {

      const updatedTasks = [...tasks];

      updatedTasks[index] = updatedTask;

      setTasks(updatedTasks);

    }
  };

  // Dashboard
  if (user) {

    return (

      <div className="container">

        <h1>
          Welcome Akshat Raj
        </h1>

        <input
          type="text"
          placeholder="Enter Task"
          value={task}
          onChange={(e) =>
            setTask(e.target.value)
          }
        />

        <button onClick={addTask}>
          Add Task
        </button>

        <ul>

          {tasks.map((t, index) => (

            <li key={index}>

              {t}

              <button
                onClick={() =>
                  editTask(index)
                }
              >
                Edit
              </button>

              <button
                onClick={() =>
                  deleteTask(index)
                }
              >
                Delete
              </button>

            </li>

          ))}

        </ul>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

      </div>

    );
  }

  return (

    <div className="container">

      <h1>
        {isLogin ? "Login" : "Signup"}
      </h1>

      {!isLogin && (

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

      )}

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      {isLogin ? (

        <button onClick={loginUser}>
          Login
        </button>

      ) : (

        <button onClick={registerUser}>
          Signup
        </button>

      )}

      <button
        className="switch-btn"
        onClick={() =>
          setIsLogin(!isLogin)
        }
      >

        {isLogin
          ? "Create New Account"
          : "Already have an account?"}

      </button>

    </div>

  );
}

export default App;