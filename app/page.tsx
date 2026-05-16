"use client";

import { useState } from "react";
import cards from "@/data/letters.json";

type Card = {
  letter: string;
  english: string;
  group: string;
  category: string;
  example: string;
};

export default function Home() {
  const flashcards = cards as Card[];

  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const current = flashcards[index];

  const nextCard = () => {
    setFlipped(false);

    setIndex(
      (prev) => (prev + 1) % flashcards.length
    );
  };

  const prevCard = () => {
    setFlipped(false);

    setIndex(
      prev =>
        prev === 0
          ? flashcards.length - 1
          : prev - 1
    );
  };

  const shuffleCard = () => {
    setFlipped(false);

    const random =
      Math.floor(
        Math.random() *
        flashcards.length
      );

    setIndex(random);
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold text-center mb-8">
        Sanskrit Flashcards
      </h1>

      <div className="text-center mb-4">
        Card {index + 1} / {flashcards.length}
      </div>

      <div
        onClick={() => setFlipped(!flipped)}
        className="
          mx-auto
          cursor-pointer
          bg-white
          rounded-2xl
          shadow-lg
          w-full
          max-w-md
          min-h-[250px]
          p-6
          flex
          items-center
          justify-center
          text-center
        "
      >
        {!flipped ? (
          <div>
            <div className="
            text-5xl
            sm:text-6xl
            md:text-7xl
            lg:text-8xl
            font-semibold
            ">
              {current.letter}
            </div>

            <p className="text-gray-500 mt-3">
              Tap to flip
            </p>
          </div>
        ) : (
          <div>
            <div className="text-6xl">
              {current.letter}
            </div>

            <div className="
              mt-3
              text-lg
              sm:text-xl
              md:text-2xl
              ">
              {current.english}
            </div>

            <div className="mt-2 text-sm text-gray-500">
              {current.group}
            </div>

            <div className="mt-3">
              {current.category}
            </div>
          </div>
        )}
      </div>

      <div className="
        flex
        flex-wrap
        gap-3
        justify-center
        mt-8
        ">

        <button
          onClick={prevCard}
          className="
          px-4
          py-2
          rounded
          w-[120px]
          sm:w-auto
          "
        >
          Previous
        </button>

        <button
          onClick={shuffleCard}
          className="
          px-4
          py-2
          rounded
          w-[120px]
          sm:w-auto
          "
        >
          Shuffle
        </button>

        <button
          onClick={nextCard}
          className="
          px-4
          py-2
          rounded
          w-[120px]
          sm:w-auto
          "
        >
          Next
        </button>

      </div>

    </main>
  );
}