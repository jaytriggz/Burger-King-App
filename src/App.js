import React from "react";
import Layout from "./components/Layout/Layout";
import Burger from "./containers/BurgerBuilder/Burger";
import "./App.css";

function App() {
  return (
    <Layout>
      <Burger />
    </Layout>
  );
}

export default App;
