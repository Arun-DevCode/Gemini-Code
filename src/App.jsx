import { useState, useEffect } from "react";
import { getAllUsers, handleCreateUser } from "./api/users";

function App() {
  const [users, setUsers] = useState([]);

  // API : to get users data
  useEffect(() => {
    getAllUsers().then((res) => {
      setUsers(res);
    });
  }, []);

  const newUser = {
    id: 5,
    username: "Abinaya",
    email: "testuser@gmail.com",
    password: "testuser@2026",
    reviewedMovies: "M001",
    createdAt: "07/01/2026",
  };

  return (
    <section>
      <button onClick={() => handleCreateUser(newUser)}>Create User</button>

      <div className="container">
        {users?.map((user) => (
          <li key={user.id}>
            <h1>{user.username}</h1>
          </li>
        ))}
      </div>
    </section>
  );
}

export default App;
