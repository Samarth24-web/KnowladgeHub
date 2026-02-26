import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import CreateArticle from "./pages/CreateArticle";
import EditArticle from "./pages/EditArticle";
import ArticleDetail from "./pages/ArticleDetail";
import Dashboard from "./pages/Dashboard";

function App() {

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<Navigate to="/login" />} />

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route path="/home" element={
            <ProtectedRoute><Home/></ProtectedRoute>
          }/>

          <Route path="/create" element={
            <ProtectedRoute><CreateArticle/></ProtectedRoute>
          }/>

          <Route path="/edit/:id" element={
            <ProtectedRoute><EditArticle/></ProtectedRoute>
          }/>

          <Route path="/article/:id" element={
            <ProtectedRoute><ArticleDetail/></ProtectedRoute>
          }/>

          <Route path="/dashboard" element={
            <ProtectedRoute><Dashboard/></ProtectedRoute>
          }/>

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;