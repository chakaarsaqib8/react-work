import React from "react";
import "./App.css";

import WelcomeMessage from "./components/WelcomeMessage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Greeting from "./components/Greeting";
import Counter from "./components/Counter";
import ToggleText from "./components/ToggleText";
import LiveInput from "./components/LiveInput";
import FruitList from "./components/FruitList";
import LoginForm from "./components/LoginForm";

function App() {
  return (
    <div className="container">
      <WelcomeMessage />
      <Header />

      <Greeting name="Chahkaar" />
      <Greeting name="Aisha" />

      <Counter />
      <ToggleText />
      <LiveInput />
      <FruitList />
      <LoginForm />
      <Footer />
    </div>
  );
}

export default App;
