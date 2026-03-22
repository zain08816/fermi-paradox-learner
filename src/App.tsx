import { Route, Routes } from "react-router-dom";
import { ExplorerPage } from "./ExplorerPage";
import "./App.css";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ExplorerPage />} />
      <Route path="*" element={<ExplorerPage />} />
    </Routes>
  );
}
