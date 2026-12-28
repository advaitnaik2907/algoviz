import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import LandingPage from "./components/LandingPage";

const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const CatalogPage = lazy(() => import("./pages/CatalogPage"));
const DataStructureStudio = lazy(() => import("./pages/DataStructureStudio"));
const AlgorithmStudio = lazy(() => import("./pages/AlgorithmStudio"));
const BattleArena = lazy(() => import("./pages/BattleArena"));
const Dashboard = lazy(() => import("./pages/Dashboard/Dashboard"));
const Quiz = lazy(() => import("./pages/Quiz"));
const QuizHistory = lazy(() => import("./pages/QuizHistory"));
const Progress = lazy(() => import("./pages/Progress"));

function AppLayout({ children }) {
  return (
    <div className="app-shell">
      <Navbar />
      <div className="app-content">
        <Suspense fallback={<RouteFallback />}>{children}</Suspense>
      </div>
      <Footer />
    </div>
  );
}

function RouteFallback() {
  return (
    <div className="route-loading" role="status">
      <div className="route-loading-spinner" />
      <span>Loading...</span>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Data Structures Track */}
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

          {/* Algorithms Track */}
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
          <Route
            path="/battle"
            element={
              <AppLayout>
                <BattleArena />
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
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
