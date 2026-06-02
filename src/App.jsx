import { Route, Routes } from "react-router-dom";
// import Courses from "./Components/Courses";
// import CoursesCards from "./Components/CoursesCards";
// import Header from "./Components/Header";
// import Updated from "./Components/Updated";
// import Newcomponent from "./Components/Newcomponent";
import Revise from "./Pages/Revise";

function App() {
  return (
    <>
    <Routes>
      {/* <Route path="/" element={<Updated />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/courses/:id" element={<Courses />} />
      <Route path="/coursecard" element={<CoursesCards />} />
      <Route path="/newcomponent" element={<Newcomponent />} /> */}
       <Route path="/revise/" element={<Revise />} />

    
    </Routes>
    </>
  );
}

export default App;