import { Route, Routes } from "react-router-dom";
// import Header from "./Components/Header/Header";
import Home1 from "./Components/Home1/Home1";
import { ToastContainer } from "react-toastify";
import Input from "./Components/Input/Input";
import { useState } from "react";


function App() {

  const [reload, setReload] = useState(false)
  return (
    <div>
      <Input setReload={setReload}/>
      <Home1 reload={reload}/>
      {/* <Header /> */}




      <ToastContainer position="top-center" />
    </div>
  );
}

export default App;