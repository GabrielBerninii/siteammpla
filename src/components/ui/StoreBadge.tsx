import Image from "next/image";

type StoreBadgeProps = {
  href: string | null;
  label: string;
  pending?: boolean;
  variant?: "default" | "light";
};

export function StoreBadge({ href, label, pending = false, variant = "default" }: StoreBadgeProps) {
  const isLight = variant === "light";
  const badge = pending
    ? {
        src: isLight ? "/assets/store/app-store-light.svg" : "/assets/store/app-store-download.svg",
        alt: "Baixar na App Store",
        width: 334,
        height: 94,
      }
    : {
        src: isLight ? "/assets/store/google-play-light.svg" : "/assets/store/google-play-download.svg",
        alt: "Disponível no Google Play",
        width: 334,
        height: 94,
      };

  return (
    <div className={`store-option store-option-${variant}`}>
      {href ? (
        <a className="store-link" href={href} target="_blank" rel="noreferrer" aria-label={label}>
          <Image
            src={badge.src}
            alt={badge.alt}
            width={badge.width}
            height={badge.height}
            className="store-badge-composite"
            priority
          />
        </a>
      ) : (
        <div className="store-badge-pending" role="img" aria-label="Aplicativo para iPhone — link da App Store ainda não disponível">
          <Image src={badge.src} alt={badge.alt} width={badge.width} height={badge.height} className="store-badge-composite" priority />
        </div>
      )}
    </div>
  );
}
