import "./App.css";
import { useState } from "react";

function App() {

  const [isLogin, setIsLogin] = useState(false);

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [notes, setNotes] = useState([]);

  const [note, setNote] = useState("");

  const [editId, setEditId] = useState(null);



  // ================= LOGIN =================

  const loginUser = () => {

    if (
      email === "o@gmail.com" &&
      password === "123456"
    ) {

      setIsLogin(true);

      alert("Login Successful");

    } else {

      alert("Invalid Credentials");

    }

  };



  // ================= ADD NOTE =================

  const addNote = () => {

    if (note === "") return;

    const newNote = {

      id: Date.now(),

      text: note

    };

    setNotes([...notes, newNote]);

    setNote("");

  };



  // ================= DELETE NOTE =================

  const deleteNote = (id) => {

    const updatedNotes =
      notes.filter(
        (item) => item.id !== id
      );

    setNotes(updatedNotes);

  };



  // ================= EDIT NOTE =================

  const editNote = () => {

    const updatedNotes =
      notes.map((item) => {

        if (item.id === editId) {

          return {
            ...item,
            text: note
          };

        }

        return item;

      });

    setNotes(updatedNotes);

    setEditId(null);

    setNote("");

  };



  // ================= LOGOUT =================

  const logout = () => {

    setIsLogin(false);

    setEmail("");

    setPassword("");

  };



  // ================= UI =================

  return (

    <div className="app">

      {!isLogin ? (

        <div className="card">

          <h1>Login</h1>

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

          <button onClick={loginUser}>
            Login
          </button>

          <p
            style={{
              marginTop: "15px",
              color: "white"
            }}
          >
            Email: o@gmail.com
            <br />
            Password: 123456
          </p>

        </div>

      ) : (

        <div className="dashboard">

          <h1>
            Welcome Akshat Raj
          </h1>

          <div className="taskBox">

            <input
              type="text"
              placeholder="Enter Note"
              value={note}
              onChange={(e) =>
                setNote(e.target.value)
              }
            />

            {editId ? (

              <button onClick={editNote}>
                Update
              </button>

            ) : (

              <button onClick={addNote}>
                Add
              </button>

            )}

          </div>

          <div className="notes">

            {notes.map((item) => (

              <div
                className="noteCard"
                key={item.id}
              >

                <h3>
                  {item.text}
                </h3>

                <div>

                  <button
                    onClick={() => {

                      setEditId(item.id);

                      setNote(item.text);

                    }}
                  >
                    Edit
                  </button>

                  <button
                    className="deleteBtn"
                    onClick={() =>
                      deleteNote(item.id)
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

          <button
            className="logoutBtn"
            onClick={logout}
          >
            Logout
          </button>

        </div>

      )}

    </div>

  );

}

export default App;