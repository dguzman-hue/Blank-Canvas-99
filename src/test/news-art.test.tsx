import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { NewsArt } from "@/components/news-art";
import { news } from "@/data/news";

describe("NewsArt", () => {
  it("dibuja una ilustración distinta para cada noticia", () => {
    const drawings = news.map((n) => renderToStaticMarkup(<NewsArt item={n} />));

    expect(drawings.length).toBeGreaterThan(5);
    expect(new Set(drawings).size).toBe(drawings.length);
  });

  it("dibuja siempre lo mismo para la misma noticia", () => {
    const item = news[0];
    if (!item) throw new Error("No hay noticias");

    expect(renderToStaticMarkup(<NewsArt item={item} />)).toBe(
      renderToStaticMarkup(<NewsArt item={item} />),
    );
  });
});
