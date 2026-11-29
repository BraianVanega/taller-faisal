// Helper de medición para Google Tag Manager.
// Regla: nunca mandar datos personales (nombre, teléfono, email, mensaje).

export type EventoAnalytics =
  | "whatsapp_click"
  | "phone_click"
  | "generate_lead"
  | "click_repuestos"
  | (string & {});

type DataLayerEvent = { event: string } & Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
  }
}

/** Empuja un evento al dataLayer de GTM. No hace nada en el servidor. */
export function track(event: EventoAnalytics, params?: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
