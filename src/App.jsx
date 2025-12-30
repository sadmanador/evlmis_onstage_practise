import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import axios from "axios";
import Navbar from "./components/Navbar";

function App() {
  const [count, setCount] = useState(0);
  const [users, setUsers] = useState([]);
  const [reqStatus, setReqStatus] = useState();
  const [products, setProducts] = useState();

  useEffect(() => {
    axios("https://pokeapi.co/api/v2/pokemon/?offset=20&limit=20")
      .then((response) => {
        setUsers(response.data.results);
        setReqStatus(response.status);
      })
      .catch(function (error) {
        console.log(error.status);
        console.log(reqStatus);
      });
  }, [count]);

  console.log(users);

  return (
    <>
      <div>
        <Navbar status={reqStatus} setProducts={setProducts} />
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <div>
        {users.map((poke, id) => (
          <p key={id}>{poke.name}</p>
        ))}
      </div>

      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 2)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
