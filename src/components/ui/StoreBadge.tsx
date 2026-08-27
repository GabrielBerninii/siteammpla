import Image from "next/image";

type StoreBadgeProps = {
  href: string | null;
  label: string;
  hideLabel?: boolean;
  pending?: boolean;
};

export function StoreBadge({ href, label, hideLabel = false, pending = false }: StoreBadgeProps) {
  const badge = pending
    ? { src: "/assets/store/app-store.svg", alt: "Baixar na App Store", width: 196, height: 60 }
    : { src: "/assets/store/google-play.svg", alt: "Disponível no Google Play", width: 221, height: 60 };

  return (
    <div className="store-option">
      {!hideLabel ? <h3>{label}</h3> : null}
      {href ? (
        <a className="store-link" href={href} target="_blank" rel="noreferrer" aria-label={label}>
          <Image
            src={badge.src}
            alt={badge.alt}
            width={badge.width}
            height={badge.height}
            className={pending ? "app-store-badge" : "google-play-badge"}
            priority
          />
        </a>
      ) : (
        <div className="store-badge-pending" role="img" aria-label="Aplicativo para iPhone — link da App Store ainda não disponível">
          <Image src={badge.src} alt={badge.alt} width={badge.width} height={badge.height} className="app-store-badge" priority />
        </div>
      )}
    </div>
  );
}
