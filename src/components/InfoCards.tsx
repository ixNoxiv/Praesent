export type InfoCard = {
  number: string;
  title: string;
  quote: string;
  explanation: string;
  source: string;
  image?: string;
};

type InfoCardsProps = {
  title: string;
  cards: InfoCard[];
};

function InfoCards({ title, cards }: InfoCardsProps) {
  return (
    <>
      <h1 className="text-5xl font-bold sm:text-6xl">{title}</h1>
      <div
        className={`grid w-full gap-6 ${
          cards.length === 2
            ? "max-w-5xl grid-cols-1 md:grid-cols-2"
            : "grid-cols-1 md:grid-cols-3"
        }`}
      >
        {cards.map((card) => (
          <section
            key={card.title}
            className="overflow-hidden border-2 border-[#8f4f35]/70 bg-[#f8ecd8]/75 text-center transition duration-300 hover:border-[#6f2f22] hover:bg-[#ead3af]"
          >
            {card.image ? (
              <img
                src={card.image}
                alt=""
                className="h-48 w-full object-cover"
              />
            ) : null}
            <div className="p-7">
              <p className="font-mono text-2xl font-semibold text-[#9b3f2f]">
                {card.number}
              </p>
              <h2 className="mt-3 text-3xl font-bold">{card.title}</h2>
              <p className="mt-4 text-xl italic leading-snug text-[#17120d]/85">
                {card.quote}
              </p>
              <p className="mt-5 text-xl leading-relaxed text-[#17120d]/70">
                {card.explanation}
              </p>
              <p className="mt-5 font-mono text-sm uppercase tracking-wide text-[#17120d]/45">
                {card.source}
              </p>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

export default InfoCards;
