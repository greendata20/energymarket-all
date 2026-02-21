import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { CommandCenter } from "./pages/CommandCenter";
import { PowerTariff } from "./pages/PowerTariff";
import { SolarEss } from "./pages/SolarEss";
import { CarbonEsg } from "./pages/CarbonEsg";
import { Ppa } from "./pages/Ppa";
import { News } from "./pages/News";
import { Sales } from "./pages/Sales";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <CommandCenter /> },
      { path: "power", element: <PowerTariff /> },
      { path: "solar", element: <SolarEss /> },
      { path: "carbon", element: <CarbonEsg /> },
      { path: "ppa", element: <Ppa /> },
      { path: "news", element: <News /> },
      { path: "sales", element: <Sales /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
