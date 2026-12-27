import { getImageProps, type ImageProps } from "next/image";
import { SZERSZE, TELEFON, zestawy } from "@/lib/zestawy";

// Zamiennik next/image: te same właściwości, ale AVIF z zapasowym WebP i bez kodu w przeglądarce.
// Wczesne pobieranie to znacznik link, bo preload() z react-dom działa też przy pobieraniu
// z wyprzedzeniem podstron z linków i ściągałby ich zdjęcia.
// source jest ukryty, bo w picture bez własnego pudełka zająłby miejsce w siatce lub rzędzie.
export default function Zdjecie({ preload, ...reszta }: ImageProps) {
  const { props } = getImageProps({ ...reszta, preload });
  const { src } = reszta;
  const plik = typeof src === "string" ? undefined : "default" in src ? src.default : src;
  const { avif, telefon, webp } = zestawy(props.srcSet, plik?.width, props.sizes);

  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  const obraz = <img {...props} srcSet={webp} />;
  const wczesnie = { rel: "preload", as: "image", imageSizes: props.sizes, fetchPriority: "high" } as const;
  return (
    <>
      {preload && telefon && <link {...wczesnie} type="image/avif" imageSrcSet={telefon} media={TELEFON} />}
      {preload && (
        <link
          {...wczesnie}
          type={avif && "image/avif"}
          href={webp ? undefined : props.src}
          imageSrcSet={avif ?? webp}
          media={telefon && SZERSZE}
        />
      )}
      {avif ? (
        <picture className="contents">
          {telefon && <source className="hidden" type="image/avif" media={TELEFON} srcSet={telefon} sizes={props.sizes} />}
          <source className="hidden" type="image/avif" srcSet={avif} sizes={props.sizes} />
          {obraz}
        </picture>
      ) : (
        obraz
      )}
    </>
  );
}
