import { useState, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/#About"></Route>
        <Route path="/#Gallery"></Route>
        <Route path="/#Contact"></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
