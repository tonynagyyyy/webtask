import { Routes, Route } from "react-router-dom";
import Banner from "./components/Banner";
import Skills from "./components/Skills";
import NavBar from "./components/NavBar";

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Banner />} />
        <Route path="/skills" element={<Skills />} />
      </Routes>
    </>
  );
}

export default App;