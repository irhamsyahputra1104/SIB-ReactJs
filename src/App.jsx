import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout/Layout";
import Home from "./pages/Home";
import Team from "./components/Team/Team";
import Contact from "./components/Contact/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<h1 className="p-6 text-red-500">404 - Not Found</h1>} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
