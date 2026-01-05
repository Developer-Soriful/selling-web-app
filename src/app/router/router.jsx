import { createBrowserRouter } from "react-router";
import { lazy, Suspense } from "react";
import Layout from "../../components/layout/Layout";
import ProtectedRoute from "../../components/common/ProtectedRoute";

// Lazy load components
const Home = lazy(() => import("../../features/apps/pages/Home"));
const AuthPage = lazy(() => import("../../features/auth/pages/AuthPage"));
const SubmitApp = lazy(() => import("../../features/submit/pages/SubmitApp"));
const AdminDashboard = lazy(() => import("../../features/admin/pages/AdminDashboard"));

// Loading component
const LoadingSpinner = () => (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto mb-2"></div>
            <p className="text-sm text-gray-600">Loading...</p>
        </div>
    </div>
);

export const router = createBrowserRouter([
    {
        path: "/",
        element: (
            <Suspense fallback={<LoadingSpinner />}>
                <Home />
            </Suspense>
        ),
    },
    {
        path: "/auth",
        element: (
            <Suspense fallback={<LoadingSpinner />}>
                <AuthPage />
            </Suspense>
        ),
    },
    {
        path: "/submit",
        element: (
            <ProtectedRoute requiredRole="contributor">
                <Suspense fallback={<LoadingSpinner />}>
                    <SubmitApp />
                </Suspense>
            </ProtectedRoute>
        ),
    },
    {
        path: "/admin",
        element: (
            <ProtectedRoute requiredRole="admin">
                <Suspense fallback={<LoadingSpinner />}>
                    <AdminDashboard />
                </Suspense>
            </ProtectedRoute>
        ),
    },
]);