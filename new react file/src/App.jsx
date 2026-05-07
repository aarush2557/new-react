import Child from "./components/Child";
import User from "./components/User";

function App() {

  // Parent Component Variables
  const name = "Aarush";
  const age = 18;

  return (
    <div>

      {/* Question 1 */}
      <h1>Parent to Child Props</h1>

      <Child name={name} age={age} />

      <hr />

      {/* Question 2 */}
      <h1>Fetch API Data</h1>

      <User />

    </div>
  );
}

export default App;