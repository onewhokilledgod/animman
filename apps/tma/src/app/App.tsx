import { RouterProvider } from "react-router";
import router from "@animman/tma/app/router/router";
import "@telegram-apps/telegram-ui/dist/styles.css";
import { AppRoot } from "@telegram-apps/telegram-ui";

export default function App() {
  return (
    <AppRoot>
      <RouterProvider router={router} />;
    </AppRoot>
  );
}
