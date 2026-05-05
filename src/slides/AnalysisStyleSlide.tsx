import AnalysisCards from "../components/AnalysisCards";
import SlideLayout from "../components/SlideLayout";

type SlideProps = {
  currentPath: string;
  navigate: (path: string) => void;
};

const styleDevices = [
  {
    number: "01",
    title: "Sprachstil",
    quote: "nec finire licet tantos mihi morte dolores",
    explanation:
      "Gehobene epische Klage: Der Tod bleibt als Ausweg verwehrt.",
    source: "Ov. Met. I, 661-662",
  },
  {
    number: "02",
    title: "Satzbau",
    quote: "Hypotaxe: quos potuit solos ... / Parataxe: fitque, quod ante fuit",
    explanation: "Komplexe Erzahlung trifft auf knappen Wendepunkt.",
    source: "Ov. Met. I, 730-731 / 739",
  },
  {
    number: "03",
    title: "Metrum",
    quote: "nec superum rector mala tanta Phoronidos ultra",
    explanation:
      "Daktylischer Hexameter schafft ruhigen, epischen Erzahlfluss.",
    source: "Ov. Met. I, 668",
  },
  {
    number: "04",
    title: "Rhythmus und Klang",
    quote: "protinus exarsit nec tempora distulit irae",
    explanation: "Der schnelle Rhythmus spiegelt die plotzliche Wut.",
    source: "Ov. Met. I, 724",
  },
];

function AnalysisStyleSlide({ currentPath, navigate }: SlideProps) {
  return (
    <SlideLayout currentPath={currentPath} navigate={navigate}>
      <AnalysisCards
        title="Stil, Satzbau, Metrum"
        subtitle="Teil 2"
        cards={styleDevices}
        layout="stacked"
      />
    </SlideLayout>
  );
}

export default AnalysisStyleSlide;
