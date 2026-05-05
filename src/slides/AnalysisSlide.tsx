import AnalysisCards from "../components/AnalysisCards";
import SlideLayout from "../components/SlideLayout";

type SlideProps = {
  currentPath: string;
  navigate: (path: string) => void;
};

const analysisDevices = [
  {
    number: "01",
    title: "Hyperbaton",
    quote: "centum luminibus cinctum caput Argus habebat",
    explanation:
      "Die Trennung von centum ... caput bildet die Ausdehnung der 100 Augen nach.",
    source: "Ov. Met. I, 625",
  },
  {
    number: "02",
    title: "Anapher",
    quote: "me miserum! ... me miserum!",
    explanation: "Die Wiederholung verstarkt Inachus' emotionale Klage.",
    source: "Ov. Met. I, 651-652",
  },
  {
    number: "03",
    title: "Polysyndeton",
    quote: "et gemitu et lacrimis et luctisono mugitu",
    explanation: "Die Haufung von et dehnt die Szene und intensiviert das Leid.",
    source: "Ov. Met. I, 731-732",
  },
  {
    number: "04",
    title: "Metapher / Symbolik",
    quote: "inducta caligine terras",
    explanation: "Der Nebel steht fur Tauschung und Verschleierung der Tat.",
    source: "Ov. Met. I, 599",
  },
  {
    number: "05",
    title: "Enallage",
    quote: "indigno ... collo",
    explanation:
      "Das Attribut gehort zu Io, steht aber beim Tierkorper: Identitat und Gestalt brechen auseinander.",
    source: "Ov. Met. I, 630",
  },
  {
    number: "06",
    title: "Hendiadyoin",
    quote: "gemitu et lacrimis",
    explanation: "Zwei Begriffe bilden eine gemeinsame Gefuhlslage.",
    source: "Ov. Met. I, 731",
  },
  {
    number: "07",
    title: "Chiasmus",
    quote: "bos quoque formosa est",
    explanation:
      "Mensch schon, Tier schon: Die Form bleibt, die Gestalt verandert sich.",
    source: "Ov. Met. I, 612",
  },
];

function AnalysisSlide({ currentPath, navigate }: SlideProps) {
  return (
    <SlideLayout currentPath={currentPath} navigate={navigate}>
      <AnalysisCards
        title="Sprachliche Mittel"
        subtitle="Teil 1"
        cards={analysisDevices}
        layout="pyramid"
      />
    </SlideLayout>
  );
}

export default AnalysisSlide;
