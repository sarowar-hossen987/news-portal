import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateNews from "./pages/CreateNews";
import NewsList from "./pages/NewsList";
import SingleNews from "./pages/SingleNews";
import Dashboard from "./pages/Dashboard";
import EditNews from "./pages/EditNews";
import Contact from "./pages/Contact";


export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Header />
        <main className="min-h-screen">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/create-news" element={<CreateNews />} />
            <Route path="/news" element={<NewsList />} />
            <Route path="/news/:id" element={<SingleNews />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/edit-news/:id" element={<EditNews />} />
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
        <Footer />
      </Router>
    </AuthProvider>
  );
}
