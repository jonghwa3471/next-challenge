import FaceCard from "@/components/face-card";
import Link from "next/link";

export interface Billionaire {
  id: string;
  name: string;
  squareImage?: string | null;
  netWorth: number;
  industries: string[];
}

async function getBillionaries() {
  const billionaries = await (
    await fetch(`https://billions-api.nomadcoders.workers.dev/`)
  ).json();
  return billionaries;
}

export default async function Home() {
  const billionaries = await getBillionaries();
  return (
    <div className="grid grid-cols-4 max-w-5xl gap-5">
      {billionaries.map((bill: Billionaire) => (
        <Link href={`/profile/${bill.id}`} key={bill.id}>
          <FaceCard
            id={bill.id}
            name={bill.name}
            squareImage={bill.squareImage}
            netWorth={bill.netWorth}
            industries={bill.industries}
          />
        </Link>
      ))}
    </div>
  );
}
