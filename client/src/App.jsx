import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
    useLocation,
} from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ReportWaste from "./pages/ReportWaste";
import MyReports from "./pages/MyReports";
import AdminDashboard from "./pages/AdminDashboard";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

const PublicRoute = ({ children }) => {
    const { isAuthenticated, isAdmin } = useAuth();

    if (isAuthenticated) {
        return (
            <Navigate
                to={isAdmin ? "/admin" : "/dashboard"}
                replace
            />
        );
    }

    return children;
};

const AppRoutes = () => {
    const { isAuthenticated, isAdmin } = useAuth();
    const location = useLocation();

    const isHomePage = location.pathname === "/";

    return (
        <div className="app">

            {isAuthenticated && !isHomePage && <Navbar />}

            <Routes>
                <Route path="/" element={<Home />} />

                <Route
                    path="/login"
                    element={
                        <PublicRoute>
                            <Login />
                        </PublicRoute>
                    }
                />

                <Route
                    path="/register"
                    element={
                        <PublicRoute>
                            <Register />
                        </PublicRoute>
                    }
                />

                <Route element={<ProtectedRoute />}>
                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/report"
                        element={<ReportWaste />}
                    />

                    <Route
                        path="/my-reports"
                        element={<MyReports />}
                    />
                </Route>

                <Route element={<ProtectedRoute adminOnly />}>
                    <Route
                        path="/admin"
                        element={<AdminDashboard />}
                    />
                </Route>

                <Route
                    path="*"
                    element={
                        <Navigate
                            to={
                                isAuthenticated
                                    ? isAdmin
                                        ? "/admin"
                                        : "/dashboard"
                                    : "/"
                            }
                            replace
                        />
                    }
                />
            </Routes>
        </div>
    );
};

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;