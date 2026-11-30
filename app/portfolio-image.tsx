import Image from "next/image";

export type PortfolioImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  device?: "iphone";
};

export function imageAspect(image: PortfolioImage) {
  return image.device === "iphone" ? 732 / 1515 : image.width / image.height;
}

export function PortfolioArtwork({ image, preload, decorative = false }: {
  image: PortfolioImage;
  preload?: boolean;
  decorative?: boolean;
}) {
  const { device, alt, ...asset } = image;
  const content = <Image {...asset} alt={decorative ? "" : alt} preload={preload} unoptimized />;

  if (device !== "iphone") return content;

  return (
    <span className="portfolio-iphone">
      <span className="iphone-viewport">
        <span className="iphone-status" aria-hidden="true">
          <span>9:41</span>
          <span className="iphone-status-icons">
            <span className="iphone-cellular" />
            <span className="iphone-wifi" />
            <span className="iphone-battery" />
          </span>
        </span>
        <span className="iphone-content">{content}</span>
        <span className="iphone-gesture" aria-hidden="true" />
      </span>
    </span>
  );
}
