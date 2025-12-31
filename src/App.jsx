import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault(); //by this we can prevent the reloading of page, which is the default nature of form
    console.log("Form submit by", title);
    setTitle("");
  };
  return (
    <>
      <form
        onSubmit={(e) => {
          handleSubmit(e);
        }}
      >
        <input
          type="text"
          placeholder="enter name"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <button>Submit</button>
      </form>
    </>
  );
}

export default App;
