import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Page from "./app/pages/page";
import Projet from "./app/projet/projet";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Page />} />
        <Route path="/projet" element={<Projet />} />
      </Routes>
    </Router>
  );
}

export default App;