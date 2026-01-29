import React from "react";
import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Chats from "./pages/Chats";
import Admin from "./pages/Admin";

export default class App extends React.Component {
  render(): React.ReactNode {
    return (
      <div className="App">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/chats" element={<Chats />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    );
  }
}