import SlideLayout from "../components/SlideLayout";

type SlideProps = {
  currentPath: string;
  navigate: (path: string) => void;
};

function SourcesSlide({ currentPath, navigate }: SlideProps) {
  return (
    <SlideLayout currentPath={currentPath} navigate={navigate}>
      <h1 className="text-5xl font-bold sm:text-6xl">Quellenverzeichnis</h1>
      <div className="grid w-full max-w-6xl grid-cols-1 gap-5 text-center md:grid-cols-2">
        <section className="border-2 border-[#8f4f35]/70 bg-[#f8ecd8]/75 p-6">
          <h2 className="text-3xl font-bold">Text / Übersetzung</h2>
          <p className="mt-4 text-xl leading-snug text-[#17120d]/75">
            lateinlex.de
            <br />
            gottwein.de/Lat/ov/met01de.php
            <br />
            ihes.fr/~fguenth/files/Ovid.pdf
          </p>
        </section>
        <section className="border-2 border-[#8f4f35]/70 bg-[#f8ecd8]/75 p-6">
          <h2 className="text-3xl font-bold">Tools / Hilfe</h2>
          <p className="mt-4 text-xl leading-snug text-[#17120d]/75">
            Claude.ai
            <br />
            ChatGPT
            <br />
            Codex.ai
          </p>
        </section>
        <section className="border-2 border-[#8f4f35]/70 bg-[#f8ecd8]/75 p-6">
          <h2 className="text-3xl font-bold">Video</h2>
          <p className="mt-4 text-xl leading-snug text-[#17120d]/75">
            youtube.com/watch?v=BFIj0_Sf1JM
          </p>
        </section>
        <section className="border-2 border-[#8f4f35]/70 bg-[#f8ecd8]/75 p-6">
          <h2 className="text-3xl font-bold">Bildquellen</h2>
          <p className="mt-4 text-xl leading-snug text-[#17120d]/75">
            nationalgallery.org.uk/paintings/pieter-lastman-juno-discovering-jupiter-with-io
            <br />
            canva.com
          </p>
        </section>
      </div>
    </SlideLayout>
  );
}

export default SourcesSlide;
