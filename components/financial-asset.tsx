interface FinancialAssetProps {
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
}

export default function FinancialAsset({
  ticker,
  numberOfShares,
  exerciseOptionPrice,
}: FinancialAssetProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-neutral-400 p-2 py-4">
      <h2>Ticker: {ticker}</h2>
      <h2>Shares: {numberOfShares.toLocaleString()}</h2>
      {exerciseOptionPrice ? (
        <h2>Exercise Price: ${exerciseOptionPrice}</h2>
      ) : null}
    </div>
  );
}
