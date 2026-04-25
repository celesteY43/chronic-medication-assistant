import { AppStoreProvider } from "../store/app-store";
import { ToastProvider } from "../components/feedback/ToastProvider";
import { AppRoutes } from "../routes";

export function App() {
  return (
    <AppStoreProvider>
      <ToastProvider>
        <AppRoutes />
      </ToastProvider>
    </AppStoreProvider>
  );
}
