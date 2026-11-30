import { asText } from "@prismicio/client";
import { site } from "@/data/site";
import { getPosts } from "@/lib/blog";

// Resumen en texto plano para asistentes de IA (ChatGPT, Perplexity, Gemini…).
// Formato: https://llmstxt.org
export async function GET() {
  const posts = await getPosts();
  const d = site.direccion;
  const horarios = site.horarios
    .map((h) => `- ${h.dias}: ${h.desde && h.hasta ? `${h.desde} a ${h.hasta}` : "cerrado"}`)
    .join("\n");
  const servicios = [...site.servicios, site.revisionVtv].map((s) => `- ${s.nombre}: ${s.texto}`).join("\n");
  const notas = posts
    .map((p) => `- [${asText(p.data.title)}](${site.url}/blog/${p.uid})${p.data.excerpt ? `: ${p.data.excerpt}` : ""}`)
    .join("\n");

  const texto = `# ${site.nombre}

> ${site.descripcionCorta} en ${d.calle} (${d.esquina}), ${d.ciudad}, ${d.provincia}. ${site.frase} Las consultas y los turnos se coordinan por WhatsApp.

## Datos del taller

- Dirección: ${d.calle}, ${d.esquina}, ${d.ciudad} (CP ${d.codigoPostal}), ${d.provincia}, Argentina
- WhatsApp y teléfono: ${site.telefono}
- WhatsApp directo: https://wa.me/${site.whatsapp}
- Google Maps: ${site.redes.googleMaps}
- Instagram: ${site.redes.instagramTaller}
- Calificación en Google: ${site.calificacion.promedio} de 5 (${site.calificacion.cantidad} reseñas)
- Zona de atención: Mar del Plata y Batán

## Horarios

${horarios}

## Servicios

${servicios}

## Cómo trabajamos

${site.pasos.map((p, i) => `${i + 1}. ${p.titulo}: ${p.texto}`).join("\n")}

## Repuestos

- [Repuestos Faisal](https://repuestos.tallerfaisal.com.ar): venta de repuestos para todas las marcas en la misma dirección, con retiro en el local o envío.

## Blog

${notas || "- Todavía no hay notas publicadas."}

## Optional

- [Sitio web](${site.url})
- [Blog](${site.url}/blog)
`;

  return new Response(texto, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
