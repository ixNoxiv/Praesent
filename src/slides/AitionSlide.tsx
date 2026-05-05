import InfoCards from "../components/InfoCards";
import SlideLayout from "../components/SlideLayout";

type SlideProps = {
  currentPath: string;
  navigate: (path: string) => void;
};

const aitionCards = [
  {
    number: "01",
    title: "Pfauenaugen",
    image: "/collage/peacock-eye.jpg",
    quote: "excipit hos volucrisque suae ... caudam stellantibus inplet",
    explanation:
      "Juno setzt Argus' Augen in den Pfau: Mythos erklart Naturbeobachtung.",
    source: "Ov. Met. I, 720-723",
  },
  {
    number: "02",
    title: "Panflote",
    image: "/collage/panflute.jpg",
    quote: "calamos tenuisse palustres ... nomen tenuisse puellae",
    explanation:
      "Syrinx wird zu Schilfrohr; daraus entsteht die Panflote als Verbindung von Natur, Musik und Mythos.",
    source: "Ov. Met. I, 706 / 711-712",
  },
];

function AitionSlide({ currentPath, navigate }: SlideProps) {
  return (
    <SlideLayout currentPath={currentPath} navigate={navigate}>
      <InfoCards title="Aition" cards={aitionCards} />
    </SlideLayout>
  );
}

export default AitionSlide;
