import { useState } from "react";

import "./App.css";
import { Routes, Route } from "react-router";
import Latijn from "./pages/Latijn/Latijn";
import EersteDeclinatie from "./pages/Latijn/EersteDeclinatie/EersteDeclinatie";
import EersteDeclinatieLevel0 from "./pages/Latijn/EersteDeclinatie/Level0";
import TweedeDeclinatie from "./pages/Latijn/TweedeDeclinatie/TweedeDeclinatie";
import TweedeDeclinatieLevel1 from "./pages/Latijn/TweedeDeclinatie/Level1";
import Layout from "./layouts/Layout";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Latijn />} />
          <Route path="latijn">
            <Route index element={<Latijn />} />
            <Route path="eerstedeclinatie">
              <Route index element={<EersteDeclinatie />} />
              <Route path="level0" element={<EersteDeclinatieLevel0 />} />
            </Route>
            <Route path="tweededeclinatie">
              <Route index element={<TweedeDeclinatie />} />
              <Route path="level1" element={<TweedeDeclinatieLevel1 />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
