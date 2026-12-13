import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import LandingPage from "./components/LandingPage";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CatalogPage from "./pages/CatalogPage";
import DataStructureStudio from "./pages/DataStructureStudio";
import AlgorithmStudio from "./pages/AlgorithmStudio";
import Dashboard from "./pages/Dashboard/Dashboard";
import Quiz from "./pages/Quiz";
import QuizHistory from "./pages/QuizHistory";
import Progress from "./pages/Progress";

function AppLayout({ children }) {
  return (
    <div className="app-shell">
      <Navbar />
      <div className="app-content">{children}</div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Data Structures Track (Learn the Concept + Code + Visualization) */}
        <Route
          path="/data-structures"
          element={
            <AppLayout>
              <CatalogPage track="data-structures" />
            </AppLayout>
          }
        />
        <Route
          path="/data-structures/:topicId"
          element={
            <AppLayout>
              <DataStructureStudio />
            </AppLayout>
          }
        />

        {/* Algorithms Track (Learn the Algorithms + Code + Visualization) */}
        <Route
          path="/algorithms"
          element={
            <AppLayout>
              <CatalogPage track="algorithms" />
            </AppLayout>
          }
        />
        <Route
          path="/algorithms/:algorithmId"
          element={
            <AppLayout>
              <AlgorithmStudio />
            </AppLayout>
          }
        />

        {/* Legacy routes kept compatible */}
        <Route
          path="/learn"
          element={
            <AppLayout>
              <CatalogPage track="all" />
            </AppLayout>
          }
        />
        <Route
          path="/learn/:algorithmId"
          element={
            <AppLayout>
              <AlgorithmStudio />
            </AppLayout>
          }
        />
        <Route
          path="/visualizer"
          element={
            <AppLayout>
              <AlgorithmStudio />
            </AppLayout>
          }
        />

        {/* Quizzes & Progress */}
        <Route
          path="/quiz"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Quiz />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/quiz/:algorithm"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Quiz />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/quiz-history"
          element={
            <ProtectedRoute>
              <AppLayout>
                <QuizHistory />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/progress"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Progress />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Dashboard />
              </AppLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
