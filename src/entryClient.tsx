
import { createRoot } from "react-dom/client";
import { App } from "./main";


// Render Application
const rootElement = window.document.getElementById("root");

if (rootElement) {
  const root = createRoot(rootElement);
  root.render(<App/>);

}
else {
  throw new Error(
    "Root element not found. Check index.html."
  );
}