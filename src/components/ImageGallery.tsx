import Image from "next/image";

export default function ImageGallery({
  images,
}: {
  images: Array<{ src: string; alt?: string }>;
}) {
  if (!images || images.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {images.map((img, i) => (
        <div key={img.src + i} className="relative w-full aspect-[4/3] overflow-hidden rounded-xl border border-neutral-800">
          <Image
            src={img.src}
            alt={img.alt ?? `Gallery image ${i + 1}`}
            fill
            className="object-cover"
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            priority={i < 2}
          />
        </div>
      ))}
    </div>
  );
}
