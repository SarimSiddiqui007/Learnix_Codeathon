import { useState } from "react";
import { saveSkills } from "../services/api";
import { useNavigate } from "react-router-dom";

function Skills() {
  const [learning, setLearning] = useState("");
  const [teaching, setTeaching] = useState("");
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const submitSkills = async () => {
    await saveSkills(userId, {
      skillsLearning: learning,
      skillsTeaching: teaching,
    });
    navigate("/dashboard");
  };

  return (
    <div className="container mt-5">
      <h2>Your Skills</h2>
      <input className="form-control mb-2" placeholder="Skills to learn" onChange={(e) => setLearning(e.target.value)} />
      <input className="form-control mb-2" placeholder="Skills to teach" onChange={(e) => setTeaching(e.target.value)} />
      <button className="btn btn-success" onClick={submitSkills}>Save</button>
    </div>
  );
}

export default Skills;
