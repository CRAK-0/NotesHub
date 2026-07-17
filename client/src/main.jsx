import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import { AuthProvider } from "../context/AuthContext.jsx";
import { NoteProvider } from "../context/NoteContext.jsx";

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <NoteProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </NoteProvider>
  </AuthProvider>,
);
