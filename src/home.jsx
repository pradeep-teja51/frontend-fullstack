import { useEffect, useState } from "react";
import { getProperties } from "../api";

const Home = () => {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/properties")
      .then(res => res.json())
      .then(data => setProperties(data));
  }, []);

  return (
    <div>
      <h1>Homestays</h1>

      {properties.map((p) => (
        <div key={p.id}>
          <h3>{p.name}</h3>
          <p>{p.location}</p>
          <p>₹{p.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Home;