import { useState } from "react";
import SlideLayout from "../components/SlideLayout";

type SlideProps = {
  currentPath: string;
  navigate: (path: string) => void;
};

const characters = [
  {
    name: "Jupiter",
    role: "Ausloser: Begierde und Macht",
    info: "Oberster Gott, Ehemann Junos und Liebhaber Ios. Er erzeugt Nebel, verwandelt Io und vermeidet Verantwortung. Spater schickt er Merkur und leitet Ios Ruckverwandlung ein.",
    position: "left-[50%] top-[12%]",
    image: "/collage/jupiter.jpg",
  },
  {
    name: "Juno",
    role: "Ordnung, Eifersucht, Kontrolle",
    info: "Jupiters Ehefrau und Ios Gegnerin. Sie fordert Io ein, setzt Argus als Wachter ein und halt den Konflikt durch Bestrafung und Kontrolle aufrecht.",
    position: "left-[82%] top-[34%]",
    image: "/collage/juno.jpg",
  },
  {
    name: "Io",
    role: "Zentrale Leidensfigur",
    info: "Tochter des Inachus, Geliebte Jupiters, Opfer Junos und Gefangene des Argus. Sie bleibt innerlich Mensch, verliert aber Sprache und Gestalt.",
    position: "left-[50%] top-[50%]",
    image: "/collage/io.jpg",
  },
  {
    name: "Argus",
    role: "Totale Uberwachung",
    info: "Hundertaugiger Diener Junos und Bewacher Ios. Sein Tod durch Merkur bringt Bewegung in die Handlung; seine Augen erklaren den Pfau.",
    position: "left-[18%] top-[34%]",
    image: "/collage/argus.jpg",
  },
  {
    name: "Mercurius",
    role: "List und Sprache",
    info: "Gottlicher Bote und Helfer Jupiters. Er besiegt Argus nicht durch rohe Macht, sondern durch Musik, Erzahlung und strategische List.",
    position: "left-[18%] top-[78%]",
    image: "/collage/mercury.jpg",
  },
  {
    name: "Inachus",
    role: "Machtloser Vater",
    info: "Flussgott und Vater Ios. Seine Klage zeigt die menschlich-emotionale Folge gottlicher Willkur und verstarkt Ios Tragik.",
    position: "left-[82%] top-[78%]",
    image: "/collage/nile.jpg",
  },
];

const characterConnections: Record<string, string[]> = {
  Jupiter: ["Io", "Juno", "Mercurius"],
  Juno: ["Jupiter", "Io", "Argus"],
  Io: ["Jupiter", "Juno", "Argus", "Inachus"],
  Argus: ["Juno", "Io", "Mercurius"],
  Mercurius: ["Jupiter", "Argus"],
  Inachus: ["Io"],
};

const networkLines = [
  { from: "Io", to: "Jupiter", x1: 50, y1: 50, x2: 50, y2: 12 },
  { from: "Io", to: "Juno", x1: 50, y1: 50, x2: 82, y2: 34 },
  { from: "Io", to: "Argus", x1: 50, y1: 50, x2: 18, y2: 34 },
  { from: "Io", to: "Mercurius", x1: 50, y1: 50, x2: 18, y2: 78 },
  { from: "Io", to: "Inachus", x1: 50, y1: 50, x2: 82, y2: 78 },
  { from: "Jupiter", to: "Juno", x1: 50, y1: 12, x2: 82, y2: 34 },
  { from: "Juno", to: "Argus", x1: 82, y1: 34, x2: 18, y2: 34 },
  { from: "Argus", to: "Mercurius", x1: 18, y1: 34, x2: 18, y2: 78 },
];

function CharacterNetwork() {
  const [selectedName, setSelectedName] = useState("Io");
  const selectedCharacter =
    characters.find((character) => character.name === selectedName) ??
    characters[0];
  const connectedNames = characterConnections[selectedName] ?? [];

  return (
    <div className="grid w-full items-center gap-8 md:grid-cols-2">
      <div className="relative h-[34rem]">
        <svg
          className="absolute inset-0 h-full w-full text-[#17120d]/25"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {networkLines.map((line) => {
            const isActive =
              line.from === selectedName ||
              line.to === selectedName ||
              (connectedNames.includes(line.from) &&
                connectedNames.includes(line.to));

            return (
              <line
                key={`${line.from}-${line.to}`}
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
                stroke={isActive ? "#8f4f35" : "currentColor"}
                strokeWidth={isActive ? 1.2 : 0.55}
              />
            );
          })}
        </svg>
        {characters.map((character) => (
          <button
            key={character.name}
            type="button"
            onClick={() => setSelectedName(character.name)}
            className={`absolute flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-end justify-center overflow-hidden rounded-full border-4 text-sm font-bold shadow-2xl transition duration-300 ${character.position} ${
              selectedName === character.name
                ? "border-[#7f3d2d] bg-[#b85c45] text-[#fff8ea] scale-110"
                : "border-[#8f4f35]/40 bg-[#f8ecd8]/75 text-[#17120d] hover:border-[#8f4f35]"
            }`}
          >
            <img
              src={character.image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="relative w-full bg-[#17120d]/70 px-1 py-1 text-[#fff8ea]">
              {character.name}
            </span>
          </button>
        ))}
      </div>

      <section className="flex min-h-96 flex-col justify-center border-l-4 border-[#8f4f35] px-8 text-left">
        <p className="font-mono text-xl uppercase tracking-[0.25em] text-[#17120d]/45">
          Charakter
        </p>
        <h1 className="mt-4 text-5xl font-black">{selectedCharacter.name}</h1>
        <h2 className="mt-3 text-2xl font-semibold text-[#9b3f2f]">
          {selectedCharacter.role}
        </h2>
        <p className="mt-5 text-2xl leading-snug text-[#17120d]/75">
          {selectedCharacter.info}
        </p>
      </section>
    </div>
  );
}

function CharactersSlide({ currentPath, navigate }: SlideProps) {
  return (
    <SlideLayout currentPath={currentPath} navigate={navigate}>
      <CharacterNetwork />
    </SlideLayout>
  );
}

export default CharactersSlide;
