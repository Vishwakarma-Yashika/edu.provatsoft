import { useLocation } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  const location = useLocation();

  // pages where WhatsApp should NOT show (optional)
  const hideWhatsApp =
    location.pathname.startsWith("/super-admin-dashboard") ||
    location.pathname.startsWith("/superadmin") ||
    location.pathname === "/login" ||
    location.pathname === "/signup";

  return (
    <>
      <AppRoutes />
      {!hideWhatsApp && <WhatsAppButton />}
    </>
  );
}

export default App;