import SlideLayout from "../components/SlideLayout";

type SlideProps = {
  currentPath: string;
  navigate: (path: string) => void;
};

function QuoteSlide({ currentPath, navigate }: SlideProps) {
  return (
    <SlideLayout currentPath={currentPath} navigate={navigate}>
      <blockquote className="text-5xl font-semibold italic leading-tight sm:text-6xl">
        &quot;Tenuit fugientem rapuitque pudorem.&quot;
      </blockquote>
      <p className="max-w-3xl text-3xl leading-snug text-[#17120d]/75">
        Er hielt die Fliehende fest und raubte ihre Keuschheit. (Ov. Met. I,
        600)
      </p>
    </SlideLayout>
  );
}

export default QuoteSlide;
