import { ImageResponse } from "next/og";
import { asText, isFilled } from "@prismicio/client";
import { site } from "@/data/site";
import { getPost, getPosts } from "@/lib/blog";

// Portada automática para compartir cada nota (WhatsApp, redes, Google Discover).
// Si la nota tiene imagen cargada en Prismic (meta_image o cover), se usa de fondo.
export const alt = "Nota del blog del Centro de Servicio Faisal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Baja de Google Fonts solo los caracteres que se usan (como TTF, el formato que acepta ImageResponse). */
async function fuente(familia: string, texto: string): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${familia}&text=${encodeURIComponent(texto)}`,
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    return url ? await fetch(url).then((r) => r.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.length > 0 ? posts.map((p) => ({ uid: p.uid })) : [{ uid: "__sin-posts__" }];
}

export default async function Image({ params }: { params: Promise<{ uid: string }> }) {
  const { uid } = await params;
  const post = await getPost(uid);
  const titulo = post ? asText(post.data.title) : site.nombre;
  const categoria = post?.data.category ?? "Consejos para tu auto";
  const foto = post && (isFilled.image(post.data.meta_image) ? post.data.meta_image : post.data.cover);
  const fondo = foto && isFilled.image(foto) ? foto.url : null;
  const largo = titulo.length > 70 ? 60 : titulo.length > 45 ? 70 : 82;

  const pie = `${site.nombre}Taller mecánico · ${site.direccion.ciudad}tallerfaisal.com.ar${categoria}`;
  const [display, sans] = await Promise.all([
    fuente("Barlow+Condensed:ital,wght@1,900", titulo.toUpperCase()),
    fuente("Open+Sans:wght@700", pie + pie.toUpperCase()),
  ]);
  const fonts = [
    ...(display ? [{ name: "Barlow", data: display, weight: 900 as const, style: "italic" as const }] : []),
    ...(sans ? [{ name: "OpenSans", data: sans, weight: 700 as const, style: "normal" as const }] : []),
  ];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0a0f1a", color: "white", fontFamily: "OpenSans" }}>
        {fondo && (
          <img src={fondo} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0, objectFit: "cover", opacity: 0.35 }} />
        )}
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 18, background: "#2f6bff" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 80px 56px 90px", width: "100%" }}>
          <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: "#7ba3ff" }}>
            {categoria}
          </div>
          <div style={{ fontSize: largo * 1.25, fontFamily: "Barlow", fontWeight: 900, fontStyle: "italic", lineHeight: 0.95, textTransform: "uppercase", display: "flex" }}>
            {titulo}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 28, color: "#aab4c6" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ color: "white", fontWeight: 700, fontSize: 34 }}>{site.nombre}</span>
              <span>Taller mecánico · {site.direccion.ciudad}</span>
            </div>
            <span>tallerfaisal.com.ar</span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
