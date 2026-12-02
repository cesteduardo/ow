import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { OwBarMenu } from "@/components/ow-bar-menu";

export function mountBar(host: HTMLElement) {
  createRoot(host).render(
    <StrictMode>
      <OwBarMenu />
    </StrictMode>,
  );
}
