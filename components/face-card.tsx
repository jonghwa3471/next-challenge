import { Billionaire } from "@/app/(home)/page";
import { formatDollar } from "@/lib/utils";
import Image from "next/image";

export default function FaceCard({
  name,
  squareImage,
  netWorth,
  industries,
}: Billionaire) {
  const imgSrc = (() => {
    if (!squareImage) return null;
    const s = String(squareImage);
    if (!s || s === "undefined" || s === "null") return null;
    if (s.startsWith("//")) return `https:${s}`;
    if (s.startsWith("http://") || s.startsWith("https://")) return s;
    return null;
  })();

  return (
    <div className="w-full cursor-pointer overflow-hidden rounded-lg bg-[#121D24] transition hover:scale-110">
      <div className="relative aspect-square">
        {imgSrc ? (
          <Image fill className="object-cover" src={imgSrc} alt={name} />
        ) : (
          <div
            className="h-10 w-10 rounded bg-neutral-200"
            aria-hidden="true"
          />
        )}
      </div>
      <div className="min-h-28 p-2">
        <div className="">
          <h2 className="text-lg font-bold">{name}</h2>
          <h5 className="text-xs">
            {formatDollar(netWorth)} Billion / {""}
            {industries.map((i, index, array) =>
              index === array.length - 1 ? i : `${i} &`,
            )}
          </h5>
        </div>
      </div>
    </div>
  );
}
