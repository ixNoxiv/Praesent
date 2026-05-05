export type AnalysisCard = {
  number: string;
  title: string;
  quote: string;
  explanation: string;
  source: string;
};

type AnalysisCardsProps = {
  title: string;
  subtitle: string;
  cards: AnalysisCard[];
  layout?: "pyramid" | "grid" | "stacked";
};

function AnalysisCards({
  title,
  subtitle,
  cards,
  layout = "pyramid",
}: AnalysisCardsProps) {
  const rows =
    layout === "pyramid" && cards.length > 4
      ? [cards.slice(0, 3), cards.slice(3)]
      : layout === "stacked"
        ? [cards.slice(0, 2), cards.slice(2)]
        : [cards.slice(0, 1), cards.slice(1)];

  return (
    <>
      <div className="space-y-2">
        <p className="text-2xl font-semibold uppercase tracking-[0.25em] text-[#17120d]/50">
          {subtitle}
        </p>
        <h1 className="text-5xl font-bold sm:text-6xl">{title}</h1>
      </div>
      {layout === "grid" ? (
        <div className="grid w-full max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
          {cards.map((device) => (
            <section
              key={`${device.number}-${device.title}`}
              className="min-h-56 border-2 border-[#8f4f35]/70 bg-[#f8ecd8]/75 p-6 text-left transition duration-300 hover:border-[#6f2f22] hover:bg-[#ead3af]"
            >
              <p className="font-mono text-xl font-semibold text-[#9b3f2f]">
                {device.number}
              </p>
              <h2 className="mt-2 text-3xl font-bold">{device.title}</h2>
              <p className="mt-3 text-lg italic leading-snug text-[#17120d]/85">
                {device.quote}
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#17120d]/70">
                {device.explanation}
              </p>
              <p className="mt-3 font-mono text-xs uppercase tracking-wide text-[#17120d]/45">
                {device.source}
              </p>
            </section>
          ))}
        </div>
      ) : (
        <div className="flex w-full flex-col items-center gap-4">
          {rows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="flex w-full flex-wrap justify-center gap-4"
            >
              {row.map((device) => (
                <section
                  key={`${device.number}-${device.title}`}
                  className={`min-h-48 w-full ${
                    layout === "stacked" ? "max-w-[34rem] p-6" : "max-w-64 p-5"
                  } border-2 border-[#8f4f35]/70 bg-[#f8ecd8]/75 text-left transition duration-300 hover:border-[#6f2f22] hover:bg-[#ead3af] ${
                    layout === "pyramid" && rowIndex === 0 && rows.length > 1
                      ? "translate-x-8"
                      : ""
                  }`}
                >
                  <p className="font-mono text-xl font-semibold text-[#9b3f2f]">
                    {device.number}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">{device.title}</h2>
                  <p className="mt-3 text-base italic leading-snug text-[#17120d]/85">
                    {device.quote}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#17120d]/70">
                    {device.explanation}
                  </p>
                  <p className="mt-3 font-mono text-xs uppercase tracking-wide text-[#17120d]/45">
                    {device.source}
                  </p>
                </section>
              ))}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default AnalysisCards;
