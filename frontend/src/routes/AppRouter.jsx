import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../layouts/AppLayout";
import DashboardPage from "../pages/DashboardPage";
import IncidentsPage from "../pages/IncidentsPage";
import AnalyticsPage from "../pages/AnalyticsPage";
import ProfilePage from "../pages/ProfilePage";
import SettingsPage from "../pages/SettingsPage";
import NotFoundPage from "../pages/NotFoundPage";
import IncidentDetailsPage from "../pages/IncidentDetailsPage";
import CreateIncidentPage from "../pages/CreateIncidentPage";

const AppRouter = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        children: [
            { index: true, element: <DashboardPage /> },
            { path: "incidents", element: <IncidentsPage /> },
            { path: "analytics", element: <AnalyticsPage /> },
            { path: "profile", element: <ProfilePage /> },
            { path: "settings", element: <SettingsPage /> },
            { path: "*", element: <NotFoundPage /> },
            { path: "incidents/:id", element: <IncidentDetailsPage /> },
            { path: "incidents/new", element: <CreateIncidentPage /> },
        ],
    },
]);

export default AppRouter;