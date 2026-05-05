import { useEffect } from "react";
import { slidePaths } from "../presentation/navigation";

type SlideLayoutProps = {
  children: React.ReactNode;
  backgroundImage?: string;
  backgroundFit?: "contain" | "cover";
  backgroundSize?: "normal" | "smaller" | "smallest";
  backgroundBlur?: boolean;
  overlay?: boolean;
  currentPath: string;
  navigate: (path: string) => void;
};

function SlideLayout({
  children,
  backgroundImage,
  backgroundFit = "cover",
  backgroundSize = "normal",
  backgroundBlur = false,
  overlay = false,
  currentPath,
  navigate,
}: SlideLayoutProps) {
  const currentIndex = Math.max(0, slidePaths.indexOf(currentPath));
  const previousSlide = slidePaths[Math.max(0, currentIndex - 1)];
  const nextSlide = slidePaths[Math.min(slidePaths.length - 1, currentIndex + 1)];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === slidePaths.length - 1;

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowRight" && !isLast) {
        navigate(nextSlide);
      }

      if (event.key === "ArrowLeft" && !isFirst) {
        navigate(previousSlide);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFirst, isLast, navigate, nextSlide, previousSlide]);

  function handleSlideClick(event: React.MouseEvent<HTMLElement>) {
    const target = event.target as HTMLElement;

    if (target.closest("button")) {
      return;
    }

    if (event.clientX >= window.innerWidth / 2 && !isLast) {
      navigate(nextSlide);
    }

    if (event.clientX < window.innerWidth / 2 && !isFirst) {
      navigate(previousSlide);
    }
  }

  return (
    <main
      onClick={handleSlideClick}
      className="relative flex h-screen w-screen cursor-pointer items-center justify-center overflow-hidden bg-[#efe1c8] px-6 py-16 text-center text-[#17120d] transition-opacity duration-500 sm:px-10"
    >
      {backgroundImage ? (
        <img
          src={backgroundImage}
          alt=""
          className={`absolute inset-0 h-full w-full ${
            backgroundFit === "contain" ? "object-contain" : "object-cover"
          } ${
            backgroundSize === "smallest"
              ? "scale-[0.86]"
              : backgroundSize === "smaller"
                ? "scale-95"
                : ""
          } ${backgroundBlur ? "blur-[2px]" : ""}`}
        />
      ) : null}
      {overlay ? <div className="absolute inset-0 bg-[#f4e3c7]/75" /> : null}
      <section className="relative z-10 flex w-full max-w-6xl flex-col items-center justify-center gap-8">
        {children}
      </section>
    </main>
  );
}

export default SlideLayout;
