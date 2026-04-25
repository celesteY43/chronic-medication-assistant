import { Route, Routes } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { HomePage } from "../pages/HomePage";
import { MedicineBoxPage } from "../pages/MedicineBoxPage";
import { MedicineFormPage } from "../pages/MedicineFormPage";
import { PurchaseCheckPage } from "../pages/PurchaseCheckPage";
import { RecordsPage } from "../pages/RecordsPage";
import { RefillPage } from "../pages/RefillPage";
import { SettingsPage } from "../pages/SettingsPage";
import { SideEffectsPage } from "../pages/SideEffectsPage";
import { TodayPage } from "../pages/TodayPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />} path="/">
        <Route element={<HomePage />} index />
        <Route element={<TodayPage />} path="today" />
        <Route element={<MedicineBoxPage />} path="medicines" />
        <Route element={<MedicineFormPage />} path="medicines/new" />
        <Route element={<MedicineFormPage />} path="medicines/:medicineId/edit" />
        <Route element={<PurchaseCheckPage />} path="purchase-check" />
        <Route element={<RefillPage />} path="refill" />
        <Route element={<SideEffectsPage />} path="side-effects" />
        <Route element={<RecordsPage />} path="records" />
        <Route element={<SettingsPage />} path="settings" />
      </Route>
    </Routes>
  );
}
