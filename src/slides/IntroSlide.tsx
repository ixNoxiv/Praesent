import SlideLayout from "../components/SlideLayout";

type SlideProps = {
  currentPath: string;
  navigate: (path: string) => void;
};

function IntroSlide({ currentPath, navigate }: SlideProps) {
  return (
    <SlideLayout
      currentPath={currentPath}
      navigate={navigate}
      backgroundImage="/io-intro.jpg"
      backgroundFit="contain"
    >
      <span className="sr-only">Io und Argus</span>
    </SlideLayout>
  );
}

export default IntroSlide;
