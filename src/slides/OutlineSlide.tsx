import { useEffect, useState } from "react";
import SlideLayout from "../components/SlideLayout";

type SlideProps = {
  currentPath: string;
  navigate: (path: string) => void;
};

const outlineItems = [
  "Einstieg",
  "Charaktere",
  "Geschichte",
  "Sprachliche Analyse",
  "Metamorphose",
  "Poeta Doctus",
  "Aition",
];

const outlineLabels = outlineItems.map((item) =>
  item === "Metamorphose" ? "Metamorphosen" : item,
);

function OutlineWheel() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedItem = outlineLabels[selectedIndex];
  const previousIndex =
    selectedIndex === 0 ? outlineItems.length - 1 : selectedIndex - 1;
  const nextIndex =
    selectedIndex === outlineItems.length - 1 ? 0 : selectedIndex + 1;
  const visibleItems = [
    { index: previousIndex, position: "previous" },
    { index: selectedIndex, position: "selected" },
    { index: nextIndex, position: "next" },
  ];

  useEffect(() => {
    function handleNumberKey(event: KeyboardEvent) {
      const number = Number(event.key);

      if (number >= 1 && number <= outlineItems.length) {
        setSelectedIndex(number - 1);
      }
    }

    window.addEventListener("keydown", handleNumberKey);
    return () => window.removeEventListener("keydown", handleNumberKey);
  }, []);

  return (
    <div className="grid w-full items-center gap-10 md:grid-cols-[0.46fr_1.54fr]">
      <div className="relative -ml-12 h-[34rem] overflow-hidden">
        {visibleItems.map(({ index, position }) => {
          const isSelected = position === "selected";
          const placement =
            position === "previous"
              ? "-top-4 left-20 scale-75 opacity-55"
              : position === "next"
                ? "bottom-0 left-20 scale-75 opacity-55"
                : "top-1/2 left-0 -translate-y-1/2 scale-100 opacity-100";

          return (
            <button
              key={`${position}-${index}`}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={`absolute flex h-40 w-40 items-center justify-center rounded-full border-[12px] border-[#8f4f35] text-7xl font-bold text-[#17120d] shadow-2xl transition-all duration-700 ease-out ${placement} ${
                isSelected
                  ? "bg-[#b85c45] text-[#fff8ea]"
                  : "bg-[#e3b77e] hover:scale-[0.82]"
              }`}
            >
              {index + 1}
            </button>
          );
        })}
      </div>

      <div className="flex min-h-96 flex-col items-center justify-center pl-16 text-center">
        <p className="font-mono text-6xl font-semibold text-[#17120d]/55">
          {selectedIndex + 1}
        </p>
        <h1 className="mt-5 max-w-4xl text-6xl font-black uppercase leading-none tracking-wide sm:text-7xl">
          {selectedItem}
        </h1>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {outlineItems.map((item, index) => (
            <button
              key={item}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={`h-12 w-12 rounded-full border text-xl font-bold transition duration-300 ${
                selectedIndex === index
                  ? "border-[#8f4f35] bg-[#7f3d2d] text-[#fff8ea]"
                  : "border-[#8f4f35]/30 bg-[#f8ecd8]/75 text-[#17120d] hover:border-[#8f4f35]/70"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function OutlineSlide({ currentPath, navigate }: SlideProps) {
  return (
    <SlideLayout currentPath={currentPath} navigate={navigate}>
      <OutlineWheel />
    </SlideLayout>
  );
}

export default OutlineSlide;
