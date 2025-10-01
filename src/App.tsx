import { useSetAtom } from "jotai";
import { useEffect, type ReactNode } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { toast } from "sonner";
import { getEvents } from "./api/event";
import { Navbar } from "./components/navbar";
import { subjectsAtom } from "./modal/atom";
import Dashboard from "./pages/dashboard";
import { HomePage } from "./pages/home";
import LoginPage from "./pages/login";
import SignupPage from "./pages/signup";
import { SubjectDashboard } from "./pages/subject-dashboard";

function App() {
  const setSubjects = useSetAtom(subjectsAtom);
  useEffect(() => {
    async function fetchSubjects() {
      const response = await getEvents();
      if (response.events) {
        setSubjects(response.events ?? []);
      } else if (response.error) {
        toast.error(response.error);
      }
    }
    fetchSubjects();
  }, []);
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
          <Route path="/signup" element={<SignupPage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

function WithNavbar({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

export default App;
