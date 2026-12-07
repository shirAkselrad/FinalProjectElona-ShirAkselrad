//main.jsx
//responsible for initializing the React application.
//sets up the router, authentication context and global styles.

import React from "react";
import ReactDOM from "react-dom/client";
import { AuthProvider } from "./context/AuthContext.jsx";
import "normalize.css";
import "./index.css";

import App from "./App/App.jsx";

import { BrowserRouter } from "react-router-dom";

//rendering the application with routing and authentication context
ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      <App />
    </AuthProvider>
  </BrowserRouter>,
);
