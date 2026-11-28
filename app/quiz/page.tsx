"use client";

import Link from "next/link";
import { useState } from "react";

// Les 3 questions du quiz, avec 3 réponses et la bonne réponse.
const questions = [
  {
    question: "En quelle année a eu lieu la première Nuit de l'Info ?",
    reponses: ["2009", "2011", "2015"],
    bonneReponse: 1,
  },
  {
    question: "Dans quelle ville s'est déroulée la première Nuit de l'Info ?",
    reponses: ["Paris", "Lyon", "Lille"],
    bonneReponse: 1,
  },
  {
    question: "Que fait-on pendant la Nuit de l'Info ?",
    reponses: [
      "On regarde des films",
      "On résout des défis en équipe",
      "On joue au football",
    ],
    bonneReponse: 1,
  },
];

export default function Quiz() {
  const [questionActuelle, setQuestionActuelle] = useState(0);
  const [score, setScore] = useState(0);

  // Vérifie la réponse puis passe à la question suivante.
  function repondre(index: number) {
    if (index === questions[questionActuelle].bonneReponse) {
      setScore(score + 1);
    }
    setQuestionActuelle(questionActuelle + 1);
  }

  // Remet le quiz à zéro.
  function recommencer() {
    setScore(0);
    setQuestionActuelle(0);
  }

  const termine = questionActuelle >= questions.length;

  return (
    <main className="flex min-h-full flex-1 flex-col items-center justify-center bg-zinc-50 px-6 py-16 text-center">
      {termine ? (
        <>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Quiz terminé !
          </h1>
          <p className="mt-4 text-zinc-600">
            Ton score : {score}/{questions.length}
          </p>
          <button
            onClick={recommencer}
            className="mt-8 rounded-full bg-zinc-900 px-6 py-3 text-white transition-colors hover:bg-zinc-700"
          >
            Recommencer
          </button>
          <Link
            href="/"
            className="mt-4 text-zinc-600 underline underline-offset-4 transition-colors hover:text-zinc-900"
          >
            Retour à l'accueil
          </Link>
        </>
      ) : (
        <>
          <p className="text-sm text-zinc-500">
            Question {questionActuelle + 1} sur {questions.length}
          </p>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
            {questions[questionActuelle].question}
          </h1>
          <div className="mt-8 flex w-full max-w-md flex-col gap-3">
            {questions[questionActuelle].reponses.map((reponse, index) => (
              <button
                key={reponse}
                onClick={() => repondre(index)}
                className="rounded-full border border-zinc-300 bg-white px-6 py-3 text-zinc-900 transition-colors hover:bg-zinc-100"
              >
                {reponse}
              </button>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
