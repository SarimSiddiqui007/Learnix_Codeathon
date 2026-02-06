import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Skills from "./pages/Skills";
import Dashboard from "./pages/Dashboard";
import Leaderboard from "./pages/Leaderboard";
import BuildTeam from "./pages/BuildTeam";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/landing" element={<Landing />} />
        <Route path="/" element={<Login />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/build-team" element={<BuildTeam/>} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
