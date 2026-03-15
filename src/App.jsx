import "./App.css";
import { users } from "./users";
import UserProfile from "./UserProfile";

function App() {
  return (
    <>
      <div className="main">
        {users.map((user) => (
          <UserProfile user={user} key={user.id} />
        ))}
      </div>
    </>
  );
}

export default App;
