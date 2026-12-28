import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { imageName, publicPages } from "@/lib/discovery";

export const dynamicParams = false;

export function generateStaticParams() {
  return publicPages.map((page) => ({ image: imageName(page) }));
}

export async function GET(
  _: Request,
  { params }: RouteContext<"/share/[image]">,
) {
  const { image } = await params;
  const page = publicPages.find((item) => imageName(item) === image);
  if (!page) return new Response(null, { status: 404 });

  const fonts = join(process.cwd(), "node_modules/geist/dist/fonts");
  const [sans, mono] = await Promise.all([
    readFile(join(fonts, "geist-sans/Geist-SemiBold.ttf")),
    readFile(join(fonts, "geist-mono/GeistMono-Regular.ttf")),
  ]);
  const { heading, label, path } = page;
  const portrait =
    path === "/"
      ? (
          await readFile(join(process.cwd(), "public/kian-social.png"))
        ).toString("base64")
      : null;
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "64px 76px",
          background: "#121212",
          color: "#f5f5f5",
          fontFamily: "Mono",
          fontSize: 26,
        }}
      >
        {portrait && (
          <img
            alt=""
            width={276}
            height={276}
            style={{
              position: "absolute",
              right: 70,
              top: 96,
              borderRadius: 138,
            }}
            src={"data:image/png;base64," + portrait}
          />
        )}
        <div
          style={{ display: "flex", alignItems: "center", letterSpacing: 3 }}
        >
          <div
            style={{
              width: 20,
              height: 20,
              marginRight: 20,
              background: "#f5f5f5",
            }}
          />
          {label.toUpperCase()}
        </div>
        <div
          style={{
            display: "flex",
            fontFamily: "Sans",
            letterSpacing: "-0.055em",
            fontSize: portrait ? 90 : heading.length > 42 ? 68 : 106,
            lineHeight: 1.04,
            maxWidth: portrait ? 700 : 980,
            maxHeight: 300,
            overflow: "hidden",
          }}
        >
          {heading}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #555",
            paddingTop: 28,
          }}
        >
          <div style={{ display: "flex", maxWidth: 790 }}>
            {path === "/" ? profile.introduction : profile.name}
          </div>
          <div style={{ display: "flex", marginRight: 10 }}>
            {Array.from({ length: 12 }, (_, i) => (
              <div
                key={i}
                style={{
                  height: 38,
                  width: 2 + i,
                  background: "#f5f5f5",
                  marginLeft: 8,
                  transform: "skewX(-25deg)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Sans", data: sans },
        { name: "Mono", data: mono },
      ],
    },
  );
}
