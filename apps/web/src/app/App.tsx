import { lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { PublicLayout } from "../layouts/PublicLayout";
import { PortalLayout } from "../layouts/PortalLayout";
import { AdminLayout } from "../layouts/AdminLayout";
import { PlaceholderPage } from "../pages/shared/PlaceholderPage";

// Pages are downloaded only when first visited.
const HomePage = lazy(() => import("../pages/public/HomePage"));
const ContentPage = lazy(() => import("../pages/public/ContentPage"));
const ApplyPage = lazy(() => import("../pages/public/ApplyPage"));
const RequestInformationPage = lazy(() => import("../pages/public/RequestInformationPage"));
const DonatePage = lazy(() => import("../pages/public/DonatePage"));

export function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="admissions/apply" element={<ApplyPage />} />
        <Route path="request-information" element={<RequestInformationPage />} />
        <Route path="give" element={<DonatePage />} />
        <Route path="*" element={<ContentPage />} />
      </Route>

      <Route path="/portal" element={<PortalLayout />}>
        <Route index element={<Navigate to="login" replace />} />
        <Route path="login" element={<PlaceholderPage title="Student Portal Login" />} />
        <Route path="*" element={<PlaceholderPage title="Student Portal — Integration pending" />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="login" replace />} />
        <Route path="login" element={<PlaceholderPage title="Administration Login" />} />
        <Route path="*" element={<PlaceholderPage title="Administration — Integration pending" />} />
      </Route>
    </Routes>
  );
}