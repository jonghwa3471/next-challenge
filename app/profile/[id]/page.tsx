import FinancialAsset from "@/components/financial-asset";
import { formatDollar, formatIndustries } from "@/lib/utils";
import Image from "next/image";

export interface BillInfo {
  name: string;
  country: string;
  netWorth: number;
  squareImage?: string | null;
  industries: string[];
  bio: string[];
  financialAssets: {
    exchange: string;
    ticker: string;
    companyName: string;
    numberOfShares: number;
    sharePrice: number;
    currencyCode: string;
    exchangeRate: number;
    interactive: boolean;
    currentPrice: number;
    exerciseOptionPrice?: number;
  }[];
}

async function getInfo(id: string): Promise<BillInfo> {
  const info = await (
    await fetch(`https://billions-api.nomadcoders.workers.dev/person/${id}`)
  ).json();
  return info;
}

export default async function Profile({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const billInfo = await getInfo(id);
  const imgSrc = (() => {
    if (!billInfo.squareImage) return null;
    const s = String(billInfo.squareImage);
    if (!s || s === "undefined" || s === "null") return null;
    if (s.startsWith("//")) return `https:${s}`;
    if (s.startsWith("http://") || s.startsWith("https://")) return s;
    return null;
  })();
  return (
    <div className="flex flex-col gap-20">
      <div className="max-w-5xl rounded-lg bg-[#121D24] p-10 py-20">
        <div className="flex flex-col gap-5">
          <div className="relative size-80">
            {imgSrc ? (
              <Image
                fill
                className="object-cover"
                src={imgSrc}
                alt={billInfo.name}
              />
            ) : (
              <div
                className="h-10 w-10 rounded bg-neutral-200"
                aria-hidden="true"
              />
            )}
          </div>
          <div>
            <h1 className="text-3xl font-bold">{billInfo.name}</h1>
          </div>
          <div className="flex flex-col gap-2 font-bold">
            <h5>Networth: {formatDollar(billInfo.netWorth)} Billion</h5>
            <h5>Country: {billInfo.country}</h5>
            <h5>Industry: {formatIndustries(billInfo.industries)}</h5>
            <h6 className="font-normal">{billInfo.bio}</h6>
          </div>
        </div>
      </div>
      <div className="max-w-5xl rounded-lg bg-[#121D24] p-10 pt-20">
        <h1 className="text-3xl font-bold">Financial Assets</h1>
        <div className="grid grid-cols-4 gap-5 p-8">
          {billInfo.financialAssets?.map((financial, index) => (
            <FinancialAsset key={index} {...financial} />
          ))}
        </div>
      </div>
    </div>
  );
}
