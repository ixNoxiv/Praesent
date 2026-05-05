import InfoCards from "../components/InfoCards";
import SlideLayout from "../components/SlideLayout";

type SlideProps = {
  currentPath: string;
  navigate: (path: string) => void;
};

const poetaCards = [
  {
    number: "01",
    title: "Mytheneinbettung",
    quote: "Arcadiae gelidis in montibus ... nymphae Syringa vocabant",
    explanation:
      "Syrinx und Pan als Mythos im Mythos: Ovid verzogert Argus' Einschlafen und zeigt dichterische Bildung.",
    source: "Ov. Met. I, 689-691",
  },
  {
    number: "02",
    title: "Tempe",
    quote: "Est nemus Haemoniae ... vocant Tempe",
    explanation:
      "Genaue mythologische Verortung verbindet Naturraum und Sage und schafft epische Glaubwurdigkeit.",
    source: "Ov. Met. I, 568-569",
  },
  {
    number: "03",
    title: "Arkadien / Nonacris",
    quote: "Arcadiae gelidis in montibus ... Nonacrinas",
    explanation:
      "Prazise Ortsangaben wirken gelehrt und zeigen Ovids Detailwissen.",
    source: "Ov. Met. I, 689-690",
  },
];

function PoetaSlide({ currentPath, navigate }: SlideProps) {
  return (
    <SlideLayout currentPath={currentPath} navigate={navigate}>
      <InfoCards title="Poeta Doctus" cards={poetaCards} />
    </SlideLayout>
  );
}

export default PoetaSlide;
