import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import RequireAuth from "./components/RequireAuth";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MahasiswaList from "./pages/MahasiswaList";
import MahasiswaForm from "./pages/MahasiswaForm";
import "./App.css";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* public */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* protected */}
          <Route
            path="/"
            element={
              <RequireAuth>
                <MahasiswaList />
              </RequireAuth>
            }
          />
          <Route
            path="/mahasiswa/tambah"
            element={
              <RequireAuth>
                <MahasiswaForm />
              </RequireAuth>
            }
          />
          <Route
            path="/mahasiswa/edit/:id"
            element={
              <RequireAuth>
                <MahasiswaForm />
              </RequireAuth>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
