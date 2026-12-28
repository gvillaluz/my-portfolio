import Image from "next/image";

type Screen = {
  src: string;
  alt: string;
  width: number;
  height: number;
  device: "phone" | "laptop";
};

const previews: Record<string, Screen[]> = {
  "marikina-market-ticketing": [
    {
      src: "/market.webp",
      alt: "Marikina market inspection dashboard",
      width: 1360,
      height: 850,
      device: "laptop",
    },
  ],
  "flood-monitoring": [
    {
      src: "/flood-welcome.png",
      alt: "LigtasCheck AI welcome screen",
      width: 828,
      height: 1740,
      device: "phone",
    },
    {
      src: "/flood-status.png",
      alt: "River level, alert thresholds and one-hour prediction",
      width: 828,
      height: 1740,
      device: "phone",
    },
  ],
  "agri-agent": [
    {
      src: "/poultry-dashboard.png",
      alt: "PoultryPilot dashboard with market alerts and batch progress",
      width: 824,
      height: 1750,
      device: "phone",
    },
    {
      src: "/poultry-market.png",
      alt: "PoultryPilot market monitor with poultry prices",
      width: 824,
      height: 1750,
      device: "phone",
    },
  ],
  crimson: [
    {
      src: "/crimson.webp",
      alt: "Crimson desktop home screen",
      width: 1360,
      height: 850,
      device: "laptop",
    },
    {
      src: "/phone.webp",
      alt: "Crimson mobile home screen",
      width: 390,
      height: 844,
      device: "phone",
    },
  ],
  "enrollment-system": [
    {
      src: "/enrollment.png",
      alt: "Enrollment overview with totals and grade-level charts",
      width: 970,
      height: 620,
      device: "laptop",
    },
  ],
};

const previewSizes = {
  card: {
    phone: "(min-width: 768px) min(11vw, 142px), 22vw",
    laptop: "(min-width: 768px) min(35vw, 480px), 68vw",
  },
  detail: {
    phone: "(min-width: 1024px) min(12vw, 164px), 22vw",
    laptop: "(min-width: 1024px) min(38vw, 506px), 68vw",
  },
};

export function StudyVisual({
  id,
  detail = false,
}: {
  id: string;
  detail?: boolean;
}) {
  const sizes = detail ? previewSizes.detail : previewSizes.card;
  const screens = previews[id];
  if (!screens) return null;
  return (
    <figure className="mockup">
      {screens.map(({ device, ...image }) => (
        <div key={image.src} className={device}>
          <Image {...image} sizes={sizes[device]} />
        </div>
      ))}
      {id !== "crimson" && <figcaption>Sample data</figcaption>}
    </figure>
  );
}
