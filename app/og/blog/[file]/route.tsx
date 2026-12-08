import { ImageResponse } from "next/og";
import { getAllPosts, getPostBySlug } from "@/lib/blog";

export const dynamic = "force-static";

// One 1200x630 share image per blog post, built at deploy time: /og/blog/<slug>.png
export function generateStaticParams() {
  return getAllPosts().map((p) => ({ file: `${p.slug}.png` }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ file: string }> }
) {
  const { file } = await params;
  const post = getPostBySlug(file.replace(/\.png$/, ""));
  const title = post ? post.title : "TechIITFly";
  const category = post?.category || "Guide";
  const fontSize = title.length > 80 ? 54 : title.length > 55 ? 62 : 72;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0e0d0b",
          color: "#f3eee6",
          borderLeft: "14px solid #f59e0b",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#f59e0b", letterSpacing: 3, textTransform: "uppercase" }}>
          {category}
        </div>
        <div style={{ display: "flex", fontSize, lineHeight: 1.15, fontWeight: 700, maxWidth: 1020 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28, color: "#a39e94" }}>
          <div style={{ display: "flex", color: "#f3eee6", fontWeight: 700 }}>TechIITFly</div>
          <div style={{ display: "flex" }}>Websites &amp; AI chatbots for small businesses</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
