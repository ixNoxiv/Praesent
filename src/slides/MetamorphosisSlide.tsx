import SlideLayout from "../components/SlideLayout";

type SlideProps = {
  currentPath: string;
  navigate: (path: string) => void;
};

function MetamorphosisSlide({ currentPath, navigate }: SlideProps) {
  return (
    <SlideLayout currentPath={currentPath} navigate={navigate}>
      <h1 className="text-5xl font-bold sm:text-6xl">Metamorphosen</h1>
      <div className="grid w-full grid-cols-1 gap-5 text-left md:grid-cols-3">
        <section className="overflow-hidden border-2 border-[#8f4f35]/70 bg-[#f8ecd8]/75 text-center">
          <img src="/collage/cow.jpg" alt="" className="h-40 w-full object-cover" />
          <div className="p-6">
            <h2 className="text-5xl font-black">Io</h2>
            <h2 className="mt-6 text-3xl font-bold">Strafe / Schutz</h2>
            <p className="mt-3 text-xl italic text-[#17120d]/80">
              Inachidos vultus mutaverat ille iuvencam
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[#17120d]/70">
              Jupiter verbirgt seine Tat. Ambivalent: Schutz vor Juno, aber
              Verlust der Identität.
            </p>
            <p className="mt-4 font-mono text-sm text-[#17120d]/45">
              Ov. Met. I, 611
            </p>
            <p className="mt-5 border-t border-[#8f4f35]/20 pt-4 text-xl font-semibold text-[#9b3f2f]">
              Machtinstrument der Götter: Der Mensch verliert Kontrolle über
              sich selbst.
            </p>
          </div>
        </section>

        <section className="overflow-hidden border-2 border-[#8f4f35]/70 bg-[#f8ecd8]/75 text-center">
          <img
            src="/collage/peacock-eye.jpg"
            alt=""
            className="h-40 w-full object-cover"
          />
          <div className="p-6">
            <h2 className="text-5xl font-black">Argus</h2>
            <h2 className="mt-6 text-3xl font-bold">Weiterleben der Augen</h2>
            <p className="mt-3 text-xl italic text-[#17120d]/80">
              centumque oculos nox occupat una
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[#17120d]/70">
              Argus stirbt, doch Juno setzt seine hundert Augen in die Federn
              ihres Vogels.
            </p>
            <p className="mt-4 font-mono text-sm text-[#17120d]/45">
              Ov. Met. I, 720 / 722-723
            </p>
            <p className="mt-5 border-t border-[#8f4f35]/20 pt-4 text-xl font-semibold text-[#9b3f2f]">
              Erinnerung und Aition: Der Mythos erklärt die Pfauenaugen.
            </p>
          </div>
        </section>

        <section className="overflow-hidden border-2 border-[#8f4f35]/70 bg-[#f8ecd8]/75 text-center">
          <img src="/collage/io.jpg" alt="" className="h-40 w-full object-cover" />
          <div className="p-6">
            <h2 className="text-5xl font-black">Io</h2>
            <h2 className="mt-6 text-3xl font-bold">Erlösung</h2>
            <p className="mt-3 text-xl italic text-[#17120d]/80">
              fitque, quod ante fuit
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[#17120d]/70">
              Borsten verschwinden, Hörner schrumpfen: Io wird durch Jupiter
              zurückverwandelt.
            </p>
            <p className="mt-4 font-mono text-sm text-[#17120d]/45">
              Ov. Met. I, 739-740
            </p>
            <p className="mt-5 border-t border-[#8f4f35]/20 pt-4 text-xl font-semibold text-[#9b3f2f]">
              Identität kehrt zurück, aber die Erfahrung bleibt.
            </p>
          </div>
        </section>
      </div>
    </SlideLayout>
  );
}

export default MetamorphosisSlide;
