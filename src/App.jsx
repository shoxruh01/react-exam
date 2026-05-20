// App.jsx

import React from "react";
import Sidebar from "./components/sidebar/Sidebar";
import Header from "./components/header/Header";
import Fodmenu from "./components/fodmenu/Fodmenu";
import Main from "./components/main/Main";
import Section from "./components/section/Section";

const App = () => {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "20px",
          background: "#f5f5f5",
          minHeight: "100vh",
        }}
      >
        <Header
          title="Puspa Food"
          location="Bekasi, South Jakarta"
          date="June 22, 2023"
        />
        <Fodmenu />
        <Main />
        <Section />
      </div>
    </div>
  );
};

export default App;
