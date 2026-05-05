import SlideLayout from "../components/SlideLayout";

type SlideProps = {
  currentPath: string;
  navigate: (path: string) => void;
};

function TitleSlide({ currentPath, navigate }: SlideProps) {
  return (
    <SlideLayout
      currentPath={currentPath}
      navigate={navigate}
      backgroundImage="/title-background.png"
      backgroundSize="smallest"
      backgroundBlur
      overlay
    >
      <h1 className="max-w-5xl text-5xl font-bold leading-tight sm:text-6xl">
        IO • Ovid (Met. 568 - 746)
      </h1>
      <p className="text-3xl text-[#17120d]/70">Jonas Jocham</p>
    </SlideLayout>
  );
}

export default TitleSlide;
