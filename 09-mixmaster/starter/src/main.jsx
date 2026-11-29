import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "react-toastify/dist/ReactToastify.css";

import "./index.css";
import { Bounce, ToastContainer } from "react-toastify";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
    <ToastContainer
      position="top-center"
      autoClose={2000}
      theme="light"
      bodyClassName="text-slate-900"
      toastStyle={{
        color: "var(--grey-900)",
        backgroundColor: "var(--white)",
      }}
      transition={Bounce}
    />
  </React.StrictMode>,
);
