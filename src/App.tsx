import { BrowserRouter, Route, Routes } from "react-router-dom";
import { WithNavbar } from "./components/with-navbar";
import Dashboard from "./pages/dashboard";
import { HomePage } from "./pages/home";
import LoginPage from "./pages/login";
import { SubjectDashboard } from "./pages/subject-dashboard";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <WithNavbar>
                <HomePage />
              </WithNavbar>
            }
          />
          <Route
            path="/dashboard"
            element={
              <WithNavbar>
                <Dashboard />
              </WithNavbar>
            }
          />
          <Route
            path="/subject/:subjectId"
            element={
              <WithNavbar>
                <SubjectDashboard />
              </WithNavbar>
            }
          />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

