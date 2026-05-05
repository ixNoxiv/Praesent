import { useState } from "react";
import SlideLayout from "../components/SlideLayout";

type SlideProps = {
  currentPath: string;
  navigate: (path: string) => void;
};

const storyPanels = [
  {
    title: "1. Io am Fluss",
    text: "Io sitzt friedlich am Flussufer, allein, nichts deutet auf Gefahr hin.",
    detail:
      "Das ist Io. Tochter des Flussgottes Inachus, Priesterin der Juno. Ein ganz normaler Tag am Fluss ihres Vaters. Ovid gibt ihr kaum Zeit, bevor alles zusammenbricht. Zitat: Inachus unus abest – V. 583",
    image: "/story/new-01.png",
  },
  {
    title: "2. Jupiter erscheint aus dem Nebel",
    text: "Jupiter tritt aus Wolken hervor, Io weicht zurück.",
    detail:
      "Jupiter sieht sie – und das reicht. Er tritt aus dem Nichts, aus Wolken, und greift nach ihr. Io weicht zurück. Sie ahnt, was kommt. Aber gegen einen Gott gibt es keine Flucht. Zitat: o virgo Iove digna – V. 589",
    image: "/story/new-02.png",
  },
  {
    title: "3.  Io als Priesterin vor Juno",
    text: "Juno schöpft Verdacht und steigt aus dem Himmel herab, um den Schleier des Nebels zu lüften.",
    detail:
      "Das ist die Ironie die Ovid einbaut: Io ist Priesterin der Juno. Sie dient genau der Göttin, die sie später verfolgen wird. Juno erscheint hier noch fast gnädig – aber das täuscht.",
    image: "/story/new-03.png",
  },
  {
    title: "4. Jupiter und Io in Stierform",
    text: "Jupiter hüllt die Landschaft in Dunkel, Io ist gefangen.",
    detail:
      "Jupiter verdunkelt die Erde. Nicht wegen des Wetters – zur Vertuschung. Die Wolke ist bei Ovid kein Naturphänomen, sie ist eine moralische Kategorie. Er lässt buchstäblich die Welt verschwinden, damit niemand zusieht wie er Io vergewaltigt.\n Zitat: inducta latas caligine terras occuluit – V. 599",
    image: "/story/new-04.jpg",
  },
  {
    title: "5. Hera mit der Kette",
    text: "Jupiter hält die weiße Kuh fest – ihre Augen noch menschlich, bewusst, gefangen.",
    detail:
      "Juno ahnt von Anfang an die Wahrheit. Sie fordert die Kuh als Geschenk – Jupiter kann nicht ablehnen ohne sich zu verraten. Jetzt hält Juno die Kette. Das eigentliche Opfer von Jupiters Untreue rächt sich – aber nicht an ihm. An Io. Zitat: nec Iove digna – V.612",
    image: "/story/new-05.jpg",
  },
  {
    title: "6. Io wird Argus übergeben",
    text: "Argus sitzt auf dem Felsen, entspannt – die Kuh kommt nicht weg.",
    detail:
      "Argus Panoptes. Hundert Augen. Wohin er sich auch wendet – er sieht Io. Constiterat quocumque modo, spectabat ad Io. Er ist kein Bösewicht, er ist ein Werkzeug. Totale Überwachung in Menschenform. Io kann nicht entkommen, weil sie selbst im Wegsehen gesehen wird. Zitat: Constiterat quocumque modo, spectabat ad Io – V. 628",
    image: "/story/new-06.png",
  },
  {
    title: "7. Inachus erkennt Io nicht",
    text: "Inachus kniet vor der Kuh, gibt ihr Gras – ohne zu wissen, dass sie seine Tochter ist.",
    detail:
      "das ist vielleicht die bewegendste Szene. Ios Vater Inachus findet sie – und erkennt sie nicht. Er reicht ihr Gras, sie leckt ihm die Hand. Er spricht mit ihr ohne zu wissen mit wem. Io schreibt mit dem Huf ihren Namen in den Sand: I – O. Littera pro verbis – ein Buchstabe statt Worte. Zitat: littera pro verbis, quam pes in pulvere duxit – V. 649",
    image: "/story/new-07.png",
  },
  {
    title: "8. Mercur schläfert Argus ein",
    text: "Mercur spielt die Flöte, Argus schläft – alle hundert Augen fallen zu.",
    detail:
      "Jupiter schickt Mercur. Der kommt nicht mit Gewalt – er erzählt eine Geschichte. Die Geschichte der Nymphe Syrinx, die vor Pan flieht und zur Rohrflöte wird. Auge für Auge schläft ein. Das ist Ovids Pointe: Erzählen selbst ist Macht. Wer die bessere Geschichte hat, gewinnt. Zitat: euntem multa loquendo detinuit sermone diem – V. 676",
    image: "/story/new-08.jpg",
  },
  {
    title: "9. Io flieht",
    text: "Die Leidensreise geht weiter.",
    detail:
      "Nach Argus' Tod ist Io nicht sofort erlöst. Sie flieht und irrt weiter umher: Die äußere Bewegung zeigt ihr inneres Leiden.",
    image: "/story/new-09.jpg",
  },
  {
    title: "10. Io wird zurückverwandelt",
    text: "Jupiter berührt Io sanft, Licht strahlt von ihr aus – sie wird wieder Mensch, wird Göttin.",
    detail:
      "Am Nil. Jupiter bittet Juno, die nachgibt. Und dann beschreibt Ovid die Rückverwandlung Glied für Glied, rückwärts – das ist literarisch einmalig. Die Hörner schrumpfen, der Rachen zieht sich zusammen, die Hufe spalten sich in fünf Zehen. Fitque, quod ante fuit – sie wird, was sie war. Aber nicht ganz. Io kehrt nicht als Nymphe zurück. Sie wird in Ägypten als Göttin Isis verehrt. Aus Leid wird Kult. Das ist das Aition. Zitat: fitque, quod ante fuit – V. 738",
    image: "/story/new-10a.jpg",
  },
];

function ComicStory() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedPanel =
    selectedIndex === null ? null : storyPanels[selectedIndex];

  if (selectedPanel && selectedIndex !== null) {
    const nextIndex = (selectedIndex + 1) % storyPanels.length;

    return (
      <div className="grid w-full items-center gap-8 md:grid-cols-[1.25fr_0.75fr]">
        <div className="overflow-hidden border-4 border-[#8f4f35] bg-[#f8ecd8]/75">
          <img
            src={selectedPanel.image}
            alt=""
            className="h-[34rem] w-full object-cover"
          />
        </div>
        <section className="flex min-h-[34rem] flex-col justify-center border-l-4 border-[#8f4f35] px-8 text-left">
          <p className="font-mono text-2xl text-[#9b3f2f]">
            {String(selectedIndex + 1).padStart(2, "0")}
          </p>
          <h1 className="mt-4 text-5xl font-black leading-tight">
            {selectedPanel.title.replace(/^\d+\.\s*/, "")}
          </h1>
          <p className="mt-6 text-2xl leading-snug text-[#17120d]/75">
            {selectedPanel.detail}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => setSelectedIndex(nextIndex)}
              className="border border-[#8f4f35] bg-[#7f3d2d] px-6 py-3 text-lg font-bold text-[#fff8ea] transition duration-300 hover:bg-[#9b4b36]"
            >
              Weiter
            </button>
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              className="border border-[#8f4f35]/40 bg-[#f8ecd8]/75 px-6 py-3 text-lg font-bold text-[#17120d] transition duration-300 hover:border-[#8f4f35] hover:bg-[#ead3af]"
            >
              Übersicht
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <>
      <h1 className="text-5xl font-bold sm:text-6xl">Die Handlung</h1>
      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-5">
        {storyPanels.map((panel, index) => (
          <button
            key={panel.title}
            type="button"
            onClick={() => setSelectedIndex(index)}
            className="group overflow-hidden border-4 border-[#8f4f35] bg-[#f8ecd8]/75 text-left transition duration-300 hover:border-[#6f2f22] hover:bg-[#ead3af]"
          >
            <div className="relative h-32 overflow-hidden">
              <img
                src={panel.image}
                alt=""
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#17120d]/75 via-transparent to-transparent" />
            </div>
            <div className="space-y-2 p-4">
              <h2 className="text-lg font-bold leading-tight">
                {panel.title}
              </h2>
              <p className="text-sm leading-snug text-[#17120d]/75">
                {panel.text}
              </p>
            </div>
          </button>
        ))}
      </div>
    </>
  );
}

function ComicSlide({ currentPath, navigate }: SlideProps) {
  return (
    <SlideLayout currentPath={currentPath} navigate={navigate}>
      <ComicStory />
    </SlideLayout>
  );
}

export default ComicSlide;
