"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  SignpostBig,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, whatsappUrlWithMessage } from "@/lib/utils";
import { EXAM_PASSING_SCORE, QUIZ_ITEMS, TEXT_SECTION_LENGTH } from "@/lib/exam-data";
import { TrafficSignIcon } from "@/components/traffic-sign-icon";

type Stage = "intro" | "quiz" | "results";
type Experience = "nunca" | "poco" | "ya";

const OPTION_LETTERS = ["A", "B", "C", "D"];

// Opciones como "Ambas" o "Todas las anteriores" solo tienen sentido al final.
const FIXED_LAST = /^(ambas|todas|ninguna)\b/i;

const IDENTITY_ORDERS = QUIZ_ITEMS.map((q) => q.options.map((_, i) => i));

// Para cada pregunta devuelve el orden en que se muestran las opciones
// (índices originales). Se genera al empezar cada intento, nunca al renderizar,
// para no romper la hidratación del servidor.
function buildOrders(): number[][] {
  return QUIZ_ITEMS.map((q) => {
    const movable: number[] = [];
    const fixed: number[] = [];
    q.options.forEach((option, i) => (FIXED_LAST.test(option) ? fixed : movable).push(i));
    for (let i = movable.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [movable[i], movable[j]] = [movable[j], movable[i]];
    }
    return [...movable, ...fixed];
  });
}

// Paquete que recomendamos según qué tanto ha manejado la persona.
const EXPERIENCE_OPTIONS: {
  id: Experience;
  label: string;
  pkg: { name: string; price: string; detail: string };
}[] = [
  {
    id: "nunca",
    label: "Nunca he manejado",
    pkg: { name: "Avanzado", price: "4,699", detail: "6 días de clases y 9 horas de práctica" },
  },
  {
    id: "poco",
    label: "He manejado un poco",
    pkg: { name: "Básico", price: "3,899", detail: "5 días de clases y 7 horas de práctica" },
  },
  {
    id: "ya",
    label: "Ya manejo, busco mi licencia",
    pkg: { name: "Express", price: "1,999", detail: "3 días de clases y 3 horas de práctica" },
  },
];

export function ExamSimulator() {
  const [stage, setStage] = React.useState<Stage>("intro");
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<(number | null)[]>(
    Array(QUIZ_ITEMS.length).fill(null)
  );
  const [experience, setExperience] = React.useState<Experience | null>(null);
  const [showReview, setShowReview] = React.useState(false);
  const [orders, setOrders] = React.useState<number[][]>(IDENTITY_ORDERS);

  const totalQuestions = QUIZ_ITEMS.length;
  const currentQuestion = QUIZ_ITEMS[currentIndex];
  const isLastQuestion = currentIndex === totalQuestions - 1;
  const hasAnswered = answers[currentIndex] !== null;
  const isSignSection = currentIndex >= TEXT_SECTION_LENGTH;
  const justEnteredSignSection = currentIndex === TEXT_SECTION_LENGTH;

  const score = React.useMemo(
    () =>
      answers.reduce<number>(
        (total, answer, i) =>
          answer === QUIZ_ITEMS[i].correctIndex ? total + 1 : total,
        0
      ),
    [answers]
  );

  const passed = score >= EXAM_PASSING_SCORE;

  const missed = React.useMemo(
    () =>
      QUIZ_ITEMS.map((item, index) => ({ item, index, answer: answers[index] })).filter(
        ({ item, answer }) => answer !== item.correctIndex
      ),
    [answers]
  );
  const textScore = answers
    .slice(0, TEXT_SECTION_LENGTH)
    .filter((a, i) => a === QUIZ_ITEMS[i].correctIndex).length;
  const signScore = score - textScore;
  const recommended = EXPERIENCE_OPTIONS.find((o) => o.id === experience)?.pkg ?? null;

  function selectOption(optionIndex: number) {
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIndex] = optionIndex;
      return next;
    });
  }

  function goNext() {
    if (isLastQuestion) {
      setStage("results");
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }

  // Solo se abre WhatsApp cuando la persona elige un paquete a propósito.
  function handleWhatsApp() {
    if (!recommended) return;
    const level = EXPERIENCE_OPTIONS.find((o) => o.id === experience)?.label.toLowerCase();
    const message = `Hola, hice el simulacro en la página (${score}/${totalQuestions}) y quiero información para contratar el paquete ${recommended.name} ($${recommended.price}). Mi nivel: ${level}. 🚗`;
    window.open(whatsappUrlWithMessage(message), "_blank", "noopener,noreferrer");
  }

  function reset() {
    setStage("intro");
    setCurrentIndex(0);
    setAnswers(Array(QUIZ_ITEMS.length).fill(null));
    setExperience(null);
    setShowReview(false);
  }

  return (
    <div className="surface-card relative mx-auto max-w-2xl overflow-hidden rounded-3xl p-6 md:p-10">
      <div className="pointer-events-none absolute inset-0 bg-grid-faint opacity-[0.4]" />
      <div className="relative">
        {stage === "intro" && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center"
          >
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-lime-400 to-lime-600 shadow-card">
              <ShieldCheck className="h-7 w-7 text-navy-900" strokeWidth={1.8} />
            </span>
            <h2 className="mt-5 font-display text-2xl font-bold text-navy-900">
              ¿Listo para tu simulacro?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-ink-500">
              {totalQuestions} preguntas basadas en el examen teórico real que
              aplicamos en Yo Te Enseño: conocimientos generales y
              reconocimiento de señales de tránsito.
            </p>

            <div className="mx-auto mt-6 grid max-w-sm grid-cols-2 gap-3">
              <div className="flex flex-col items-center gap-2 rounded-2xl border border-ink-100 bg-white px-4 py-4">
                <BookOpen className="h-5 w-5 text-orange-500" strokeWidth={1.8} />
                <p className="text-xs font-semibold text-navy-900">
                  {TEXT_SECTION_LENGTH} preguntas
                </p>
                <p className="text-[11px] text-ink-500">Conocimientos generales</p>
              </div>
              <div className="flex flex-col items-center gap-2 rounded-2xl border border-ink-100 bg-white px-4 py-4">
                <SignpostBig className="h-5 w-5 text-lime-600" strokeWidth={1.8} />
                <p className="text-xs font-semibold text-navy-900">
                  {totalQuestions - TEXT_SECTION_LENGTH} señales
                </p>
                <p className="text-[11px] text-ink-500">Identificación visual</p>
              </div>
            </div>

            <Button
              size="lg"
              variant="primary"
              className="btn-shine mt-7"
              onClick={() => {
                setOrders(buildOrders());
                setStage("quiz");
              }}
            >
              Comenzar simulacro
              <ArrowRight className="h-4 w-4" />
            </Button>
          </motion.div>
        )}

        {stage === "quiz" && (
          <motion.div
            key={`question-${currentIndex}`}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-ink-300">
                {isSignSection ? (
                  <SignpostBig className="h-3.5 w-3.5 text-lime-600" strokeWidth={2} />
                ) : (
                  <BookOpen className="h-3.5 w-3.5 text-orange-500" strokeWidth={2} />
                )}
                {isSignSection ? "Señales de tránsito" : "Conocimientos generales"}
              </span>
              <span className="text-xs font-semibold text-lime-600">
                {currentIndex + 1}/{totalQuestions}
              </span>
            </div>
            <div className="relative mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink-100">
              <div
                className="absolute inset-y-0 z-10 w-[2px] bg-white"
                style={{
                  left: `${(TEXT_SECTION_LENGTH / totalQuestions) * 100}%`,
                }}
              />
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-lime-500 to-lime-400"
                initial={false}
                animate={{
                  width: `${((currentIndex + 1) / totalQuestions) * 100}%`,
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            {justEnteredSignSection && (
              <div className="mt-5 flex items-center gap-2 rounded-xl bg-lime-500/10 px-4 py-2.5 text-xs font-semibold text-navy-900">
                <SignpostBig className="h-4 w-4 text-lime-600" strokeWidth={2} />
                Ahora identifica las señales de tránsito
              </div>
            )}

            {currentQuestion.type === "sign" && (
              <div className="mt-6 flex justify-center">
                <div className="flex h-36 w-36 items-center justify-center rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100">
                  <TrafficSignIcon sign={currentQuestion.sign} className="h-full w-full" />
                </div>
              </div>
            )}

            <h3
              className={cn(
                "font-display text-lg font-semibold leading-snug text-navy-900 md:text-xl",
                currentQuestion.type === "sign" ? "mt-5 text-center" : "mt-7"
              )}
            >
              {currentQuestion.question}
            </h3>

            <div className="mt-6 flex flex-col gap-3">
              {orders[currentIndex].map((originalIndex, position) => {
                const option = currentQuestion.options[originalIndex];
                const selected = answers[currentIndex] === originalIndex;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => selectOption(originalIndex)}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border px-4 py-4 text-left text-[15px] transition-all duration-200",
                      selected
                        ? "border-lime-500 bg-lime-500/10 text-navy-900"
                        : "border-ink-100 bg-white text-ink-700 hover:border-navy-900/20 hover:bg-navy-900/[0.02]"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors duration-200",
                        selected
                          ? "bg-lime-500 text-navy-900"
                          : "bg-ink-100 text-ink-500"
                      )}
                    >
                      {selected ? (
                        <CheckCircle2 className="h-4.5 w-4.5" strokeWidth={2.4} />
                      ) : (
                        OPTION_LETTERS[position]
                      )}
                    </span>
                    {option}
                  </button>
                );
              })}
            </div>

            <Button
              size="lg"
              variant="primary"
              className="btn-shine mt-8 w-full"
              disabled={!hasAnswered}
              onClick={goNext}
            >
              {isLastQuestion ? "Ver mi resultado" : "Siguiente"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </motion.div>
        )}

        {stage === "results" && (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="text-center"
          >
            <span
              className={cn(
                "mx-auto flex h-16 w-16 items-center justify-center rounded-2xl shadow-card",
                passed
                  ? "bg-gradient-to-br from-lime-400 to-lime-600"
                  : "bg-gradient-to-br from-orange-400 to-orange-600"
              )}
            >
              {passed ? (
                <CheckCircle2 className="h-8 w-8 text-navy-900" strokeWidth={1.8} />
              ) : (
                <XCircle className="h-8 w-8 text-white" strokeWidth={1.8} />
              )}
            </span>

            <p className="mt-6 font-display text-4xl font-bold text-navy-900">
              {score}/{totalQuestions}
            </p>
            <p className="mt-2 font-display text-xl font-semibold text-navy-900">
              {passed ? "¡Aprobaste el simulacro!" : "Todavía no es un aprobado"}
            </p>
            <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-ink-500">
              {passed
                ? "Vas muy bien encaminado. Con un poco más de práctica llegas listo a tu examen real."
                : "No te preocupes, es justo para eso el simulacro. En Yo Te Enseño te ayudamos a repasar la teoría hasta que la domines."}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-semibold text-navy-900">
                Conocimientos {textScore}/{TEXT_SECTION_LENGTH}
              </span>
              <span className="rounded-full bg-lime-500/15 px-3 py-1 text-xs font-semibold text-navy-900">
                Señales {signScore}/{totalQuestions - TEXT_SECTION_LENGTH}
              </span>
            </div>

            {missed.length > 0 ? (
              <div className="mt-6 text-left">
                <button
                  type="button"
                  onClick={() => setShowReview((v) => !v)}
                  className="flex w-full items-center justify-between rounded-2xl border border-ink-100 bg-white px-4 py-3 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900/20"
                  aria-expanded={showReview}
                >
                  Ver las {missed.length} que fallaste, con la respuesta correcta
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      showReview && "rotate-180"
                    )}
                  />
                </button>

                {showReview && (
                  <ol className="mt-3 flex flex-col gap-3">
                    {missed.map(({ item, index, answer }) => (
                      <li
                        key={index}
                        className="rounded-2xl border border-ink-100 bg-white p-4"
                      >
                        <div className="flex items-start gap-3">
                          {item.type === "sign" && (
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-2 ring-1 ring-ink-100">
                              <TrafficSignIcon sign={item.sign} className="h-full w-full" />
                            </div>
                          )}
                          <p className="text-sm font-semibold leading-snug text-navy-900">
                            <span className="mr-1.5 text-ink-300">{index + 1}.</span>
                            {item.question}
                          </p>
                        </div>
                        <p className="mt-3 flex items-start gap-2 text-sm text-ink-500">
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" strokeWidth={2} />
                          <span>
                            Tu respuesta:{" "}
                            {answer === null ? "sin responder" : item.options[answer]}
                          </span>
                        </p>
                        <p className="mt-1.5 flex items-start gap-2 text-sm font-medium text-navy-900">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-600" strokeWidth={2} />
                          <span>Correcta: {item.options[item.correctIndex]}</span>
                        </p>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            ) : (
              <p className="mt-6 text-sm font-semibold text-lime-600">
                Sin ningún error. Perfecto.
              </p>
            )}

            <div className="mt-8 rounded-2xl border border-ink-100 bg-white p-5 text-left md:p-6">
              <h3 className="font-display text-lg font-bold text-navy-900">
                ¿Quieres aprender a manejar?
              </h3>
              <p className="mt-1 text-sm text-ink-500">
                Cuéntanos tu nivel y te decimos qué paquete te conviene. Todos
                incluyen tu día de teoría en nuestras oficinas.
              </p>

              <div className="mt-4 flex flex-col gap-2">
                {EXPERIENCE_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setExperience(option.id)}
                    className={cn(
                      "rounded-xl border px-4 py-3 text-left text-sm transition-all duration-200",
                      experience === option.id
                        ? "border-lime-500 bg-lime-500/10 font-semibold text-navy-900"
                        : "border-ink-100 text-ink-700 hover:border-navy-900/20"
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              {recommended && (
                <div className="mt-4 rounded-xl bg-navy-900 p-4 text-white">
                  <p className="text-xs font-semibold uppercase tracking-wide text-lime-400">
                    Te recomendamos
                  </p>
                  <div className="mt-1 flex items-baseline justify-between gap-3">
                    <p className="font-display text-lg font-bold">
                      Paquete {recommended.name}
                    </p>
                    <p className="font-display text-lg font-bold">${recommended.price}</p>
                  </div>
                  <p className="mt-1 text-xs text-white/70">
                    {recommended.detail}, 1 hora de simulador y examen teórico.
                  </p>
                  <Button
                    size="lg"
                    variant="primary"
                    className="btn-shine mt-4 w-full"
                    onClick={handleWhatsApp}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Quiero este paquete
                  </Button>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" variant="outline">
                <a href="/#paquetes">
                  Ver todos los paquetes
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" onClick={reset}>
                <RotateCcw className="h-4 w-4" />
                Repetir simulacro
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
