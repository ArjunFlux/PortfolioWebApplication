import React from "react";
import NavBar from "./components/NavBar/NavBar";
import HeroSection from "./components/HeroSection/HeroSection";
import FirstPage from "./components/FirstPage/FirstPage";
import SecondPage from "./components/SecondPage/SecondPage";
import ThirdPage from "./components/ThirdPage/ThirdPage";
import FourthPage from "./components/FourthPage/FourthPage";
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Resume from "./Resume";
function App() {
  return (
    <div>
      <ToastContainer/>
      <NavBar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <FirstPage />
              <SecondPage />
              <ThirdPage />
              <FourthPage />
            </>
          }/>
          <Route path="/about" element={<FirstPage/>}/>
          <Route path="/service" element={<SecondPage/>}/>
          <Route path="/work" element={<ThirdPage/>}/>
          <Route path="/contact" element={<FourthPage/>}/>
          <Route path="/resume" element={<Resume/>}/>
      </Routes>
    </div>
  );
}
export default App;
