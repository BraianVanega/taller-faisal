import Link from "next/link";
import { TarjetaPost } from "@/components/blog/tarjeta-post";
import { Reveal } from "@/components/ui/motion";
import { Seccion, TituloSeccion } from "@/components/ui/titulo";
import { getPosts } from "@/lib/blog";

/** Las últimas 3 notas del blog, para enlazarlas desde la home. */
export async function BlogInicio() {
  const posts = (await getPosts()).slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <Seccion id="blog">
      <Reveal><TituloSeccion etiqueta="Blog" titulo="Consejos para tu auto" /></Reveal>
      <ul className="grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
        {posts.map((p) => <li key={p.id}><TarjetaPost post={p} nivel="h3" /></li>)}
      </ul>
      <Link href="/blog" className="link-anim self-start text-[17px] font-bold text-azul-texto">Ver todas las notas →</Link>
    </Seccion>
  );
}
