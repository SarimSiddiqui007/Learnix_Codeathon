import { useEffect, useState } from "react";

function App() {
  const [skills, setSkills] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8081/api/learnix/skills")
      .then((res) => res.json())
      .then((data) => {
        console.log("DATA FROM BACKEND:", data);
        setSkills(data);
      })
      .catch((err) => console.error("FETCH ERROR:", err));
  }, []);

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>Learnix Dashboard</h1>

      <h3>Skills You Are Learning</h3>

      {skills === null && <p>Loading skills...</p>}

      {skills && (
        <ul>
          {skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
