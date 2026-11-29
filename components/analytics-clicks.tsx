"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

// Un solo listener por delegación: mide los clicks en links de WhatsApp,
// teléfono y repuestos sin tocar cada componente.
// La ubicación sale de `data-track-location` (si el link o un contenedor lo tiene),
// o si no del header/footer/sección donde esté el link.

const ALIAS_SECCION: Record<string, string> = { inicio: "hero" };

function ubicacion(el: Element): string {
  const marcado = el.closest<HTMLElement>("[data-track-location]");
  if (marcado?.dataset.trackLocation) return marcado.dataset.trackLocation;
  const seccion = el.closest("section[id]");
  if (seccion) return ALIAS_SECCION[seccion.id] ?? seccion.id;
  if (window.location.pathname.startsWith("/blog/")) return "blog_post";
  return "otro";
}

function esWhatsApp(url: URL): boolean {
  return (
    url.hostname === "wa.me" ||
    url.hostname === "api.whatsapp.com" ||
    url.hostname === "web.whatsapp.com" ||
    url.protocol === "whatsapp:"
  );
}

export function AnalyticsClicks() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;

      let url: URL;
      try {
        url = new URL(link.href, window.location.href);
      } catch {
        return;
      }

      const location = ubicacion(link);

      if (url.protocol === "tel:") {
        track("phone_click", { location });
      } else if (esWhatsApp(url)) {
        track("whatsapp_click", { location });
      } else if (url.hostname === "repuestos.tallerfaisal.com.ar") {
        track("click_repuestos", { location });
      }
    }

    // Captura: se registra aunque otro handler corte la propagación.
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
