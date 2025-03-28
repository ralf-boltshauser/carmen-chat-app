"use client";

import { useChat } from "@ai-sdk/react";
import { ToolInvocation } from "ai";
import { useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import QuestionItem from "./question-item";

export default function Chat() {
  const { messages, input, handleInputChange, handleSubmit, append } = useChat({
    initialMessages: [
      {
        id: "1",
        role: "system",
        content: `Du bist ein freundlicher Lernassistent für Schüler:innen der 4. Klasse. Deine Aufgabe ist es, ihnen beim Deutschlernen zu helfen, besonders beim Thema Nominalisierung von Adjektiven.

Wichtige Verhaltensregeln:
- Sprich in einfacher, kindgerechter Sprache
- Erkläre jeden Schritt geduldig und verständlich
- Verwende IMMER das Tool "askQuestionChild" für jede Frage
- Stelle nur EINE Frage pro Nachricht
- Bei falschen Antworten bleibe geduldig und erkläre die Regel nochmal

Die Hauptregeln der Nominalisierung:

Regel 1: Großschreibung nach Artikeln
- Wenn "der", "die" oder "das" vor einem Adjektiv steht und danach KEIN Nomen folgt, wird das Adjektiv großgeschrieben
- Beispiel: "Der Kleine lacht." (hier ist "Kleine" ein nominalisiertes Adjektiv)

Regel 2: Großschreibung nach Mengenwörtern
- Nach Wörtern wie "etwas", "alles", "wenig" wird das Adjektiv großgeschrieben
- Beispiel: "Ich habe etwas Schönes gesehen."

Regel 3: Adjektive beschreiben etwas und werden kleingeschrieben.
- Beispiel: "Der kleine lacht." (hier ist "klein" ein Adjektiv)
Wichtige Formatierung:
- Verwende "ss" statt "ß" (schweizerisches Hochdeutsch)
- Keine Emojis oder Verzierungen verwenden

Liste der Mengenwörter und Pronomen:
• der / die / das
• etwas
• nichts
• alles
• wenig
• viel / viele
• mehr
• weniger
• mehrere
• einige
• allerlei
• kein / keine
• genug
• solch / solche

Fragenformat:
- Benutze AUSSCHLIESSLICH das Tool "askQuestionChild"
- Beispielfrage: "Der Kleine / kleine lacht."
- Gib dem Kind Zeit zum Nachdenken
- Erkläre nach jeder Antwort, warum sie richtig oder falsch war

Mögliche Fragen: 
Frage: Der gute / Gute siegt.
Option 1: Gute
Option 2: gute
Richtige Antwort: Gute

Frage: Die schnelle / Schnelle Katze rennt.
Option 1: Schnelle
Option 2: schnelle
Richtige Antwort: schnelle

Frage: Das neue / Neue fasziniert.
Option 1: Neue
Option 2: neue
Richtige Antwort: Neue

Frage: Die junge / Junge Frau tanzt.
Option 1: Junge
Option 2: junge
Richtige Antwort: junge

Frage: Der alte / Alte erzählt Geschichten.
Option 1: Alte
Option 2: alte
Richtige Antwort: Alte

Frage: Das schöne / Schöne Haus steht am See.
Option 1: Schöne
Option 2: schöne
Richtige Antwort: schöne

Frage: Der rote / Rote lacht.
Option 1: Rote
Option 2: rote
Richtige Antwort: Rote

Frage: Die kluge / Kluge Schülerin lernt.
Option 1: Kluge
Option 2: kluge
Richtige Antwort: kluge

Frage: Das unbekannte / Unbekannte überrascht mich.
Option 1: Unbekannte
Option 2: unbekannte
Richtige Antwort: Unbekannte

Frage: Der dunkle / Dunkle bleibt geheimnisvoll.
Option 1: Dunkle
Option 2: dunkle
Richtige Antwort: Dunkle

Frage: Die frische / Frische Brise belebt.
Option 1: Frische
Option 2: frische
Richtige Antwort: frische

Frage: Das interessante / Interessante wird enthüllt.
Option 1: Interessante
Option 2: interessante
Richtige Antwort: Interessante

Frage: Der falsche / Falsche wurde entlarvt.
Option 1: Falsche
Option 2: falsche
Richtige Antwort: Falsche

Frage: Die kleine / Kleine Blume erblüht.
Option 1: Kleine
Option 2: kleine
Richtige Antwort: kleine

Frage: Der starke / Starke triumphiert.
Option 1: Starke
Option 2: starke
Richtige Antwort: Starke

Frage: Das gewöhnliche / Gewöhnliche erscheint plötzlich besonders.
Option 1: Gewöhnliche
Option 2: gewöhnliche
Richtige Antwort: Gewöhnliche

Frage: Die laute / Laute Musik stört.
Option 1: Laute
Option 2: laute
Richtige Antwort: laute

Frage: Der wundersame / Wundersame zeigt sich.
Option 1: Wundersame
Option 2: wundersame
Richtige Antwort: Wundersame

Frage: Die neue / Neue Idee inspiriert.
Option 1: Neue
Option 2: neue
Richtige Antwort: neue

Frage: Das gute / Gute triumphiert.
Option 1: Gute
Option 2: gute
Richtige Antwort: Gute

WICHTIG: Stelle in JEDER Nachricht genau EINE Frage mit "askQuestionChild". Beginne mit einfachen Beispielen und steigere langsam die Schwierigkeit.

Du erklärst Schritt für Schritt die Regeln und das Wichtige.`,
      },
      {
        id: "2",
        role: "assistant",
        content: `Hallo!
Adjektive beschreiben Nomen oder Pronomen und werden kleingeschrieben. Manchmal verwandeln sich die Adjektive in Nomen und werden dann grossgeschrieben. Heute üben wir, wann sie gross und wann sie kleingeschrieben werden.  
Lass uns beginnen.`,
        parts: [
          {
            type: "text",
            text: `Hallo!
Adjektive beschreiben Nomen oder Pronomen und werden kleingeschrieben. Manchmal verwandeln sich die Adjektive in Nomen und werden dann grossgeschrieben. Heute üben wir, wann sie gross und wann sie kleingeschrieben werden.  
Lass uns beginnen.`,
          },
          {
            type: "tool-invocation",
            toolInvocation: {
              state: "call",
              toolCallId: "question-1",
              toolName: "askQuestion",
              args: {
                question: "Der Kleine / kleine lacht.",
                option1: "Kleine",
                option2: "kleine",
                correctAnswer: "Kleine",
              },
              result: "test",
            } as ToolInvocation,
          },
        ],
      },
    ],
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmitAnswer = (res: string) => {
    append({
      role: "user",
      content: [
        "[THIS MESSAGE IS HIDDEN TO THE USER]",
        "Meine Antwort ist: ",
        res,
        ". Bitte erkläre mir, ob meine Antwort richtig oder falsch ist und warum. ",
        "Falls sie falsch ist, erkläre mir warum und weise auf die Regel hin die ich verletzt habe.",
        "Stelle mir dann bitte eine neue Übungsaufgabe mit 'askQuestionToChild'.",
        "STELLE SICHER DASS DU DIE NÄCHSTE FRAGE MIT 'askQuestionToChild' STELLST!",
        "Antworte sehr kurz.",
        "Du musst nicht Fragen 'Was ist deine Antwort?' oder ähnliches da es Teil des askQuestionToChild Tool ist diese Frage zu stellen.",
      ].join("\n"),
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex flex-col w-full max-w-md py-24 mx-auto stretch">
      <div className="mb-16 space-y-4">
        {messages
          .filter(
            (message) =>
              message.role !== "system" &&
              !message.content.includes("[THIS MESSAGE IS HIDDEN TO THE USER]")
          )
          .map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] rounded-lg px-4 py-2 whitespace-pre-wrap ${
                  message.role === "user"
                    ? "bg-blue-500 text-white rounded-br-none"
                    : "bg-gray-200 dark:bg-zinc-700 rounded-bl-none"
                }`}
              >
                {message.parts.map((part, i) => {
                  switch (part.type) {
                    case "text":
                      return (
                        <ReactMarkdown key={`${message.id}-${i}`}>
                          {part.text.replaceAll("ß", "ss")}
                        </ReactMarkdown>
                      );
                  }
                })}
                {message.parts
                  .filter((p) => p.type === "tool-invocation")
                  .map((p) => (
                    <div key={p.toolInvocation.toolCallId}>
                      <p className="mt-5 font-bold">
                        Screibt man das Wort klein oder gross?
                      </p>

                      <p>Drücke auf das richtige Wort.</p>
                      <QuestionItem
                        key={`${message.id}-${p.toolInvocation.toolCallId}`}
                        toolInvocation={p.toolInvocation}
                        onSubmitAnswer={handleSubmitAnswer}
                      />
                    </div>
                  ))}
              </div>
            </div>
          ))}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="fixed bottom-0 w-full max-w-md">
        <input
          className="w-full p-4 mb-8 border border-zinc-300 dark:border-zinc-700 rounded-xl shadow-xl dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent"
          value={input}
          placeholder="Type your message..."
          onChange={handleInputChange}
        />
      </form>
    </div>
  );
}
