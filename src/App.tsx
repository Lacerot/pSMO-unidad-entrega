import AppLayout from "@/components/layout/app-layout";
import EcommercePage from "@/pages/main/dashboard/others";
import BasicTablesPage from "@/pages/main/tables/basic-tables";
import { AuthLayout, SignInPage } from "@/pages/others/auth";
import { Error404Page } from "@/pages/main/pages";
import "flatpickr/dist/flatpickr.css";
import { Navigate, Route, Routes } from "react-router";

export default function App() {
  return (
    <Routes>
      {/* Panel principal en "/" */}
      <Route element={<AppLayout />}>
        <Route index element={<EcommercePage />} />
        <Route path="/dashboard" element={<Navigate to="/" replace />} />

        {/* Tables */}
        <Route path="/basic-tables" element={<BasicTablesPage />} />
      </Route>

      {/* Auth Layout */}
      <Route element={<AuthLayout />}>
        <Route path="/signin" element={<SignInPage />} />
      </Route>

      {/* Fallback Route */}

<Route path="*" element={<Error404Page />} />
    </Routes>
  );
}