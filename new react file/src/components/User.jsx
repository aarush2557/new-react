import { useEffect, useState } from "react";

function Users() {

  const [users, setUsers] = useState([]);

  // Fetch API
  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data));

  }, []);

  return (
    <div>

      {users.map((user) => (
        <div key={user.id}>

          <h3>Username: {user.username}</h3>
          <p>Email: { user.email } </p>

          <hr />

        </div>
      ))}

    </div>
  );
}

export default Users;