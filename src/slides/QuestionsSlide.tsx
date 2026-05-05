import SlideLayout from "../components/SlideLayout";

type SlideProps = {
  currentPath: string;
  navigate: (path: string) => void;
};

function QuestionsSlide({ currentPath, navigate }: SlideProps) {
  return (
    <SlideLayout currentPath={currentPath} navigate={navigate}>
      <p className="font-mono text-3xl uppercase tracking-[0.3em] text-[#17120d]/45">
        Abschluss
      </p>
      <h1 className="max-w-5xl text-6xl font-black leading-tight sm:text-8xl">
        Gibt es noch Fragen?
      </h1>
    </SlideLayout>
  );
}

export default QuestionsSlide;
