import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import CreateReport from "./pages/CreateReport";
import ViewReport from "./pages/ViewReport";
import SmartQuery from "./pages/SmartQuery";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/create" element={<CreateReport />} />
        <Route path="/report/:id" element={<ViewReport />} />
        <Route path="/query" element={<SmartQuery />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;