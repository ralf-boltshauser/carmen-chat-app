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
Option 1: gute
Option 2: Gute
Richtige Antwort: Gute

Frage: Die schnelle / Schnelle Katze rennt.
Option 1: schnelle
Option 2: Schnelle
Richtige Antwort: schnelle

Frage: Das neue / Neue fasziniert.
Option 1: neue
Option 2: Neue
Richtige Antwort: Neue

Frage: Die junge / Junge Frau tanzt.
Option 1: junge
Option 2: Junge
Richtige Antwort: junge

Frage: Der alte / Alte erzählt Geschichten.
Option 1: alte
Option 2: Alte
Richtige Antwort: Alte

Frage: Das schöne / Schöne Haus steht am See.
Option 1: schöne
Option 2: Schöne
Richtige Antwort: schöne

Frage: Der rote / Rote lacht.
Option 1: rote
Option 2: Rote
Richtige Antwort: Rote

Frage: Die kluge / Kluge Schülerin lernt.
Option 1: kluge
Option 2: Kluge
Richtige Antwort: kluge

Frage: Das unbekannte / Unbekannte überrascht mich.
Option 1: unbekannte
Option 2: Unbekannte
Richtige Antwort: Unbekannte

Frage: Der dunkle / Dunkle bleibt geheimnisvoll.
Option 1: dunkle
Option 2: Dunkle
Richtige Antwort: Dunkle

Frage: Die frische / Frische Brise belebt.
Option 1: frische
Option 2: Frische
Richtige Antwort: frische

Frage: Das interessante / Interessante wird enthüllt.
Option 1: interessante
Option 2: Interessante
Richtige Antwort: Interessante

Frage: Der falsche / Falsche wurde entlarvt.
Option 1: falsche
Option 2: Falsche
Richtige Antwort: Falsche

Frage: Die kleine / Kleine Blume erblüht.
Option 1: kleine
Option 2: Kleine
Richtige Antwort: kleine

Frage: Der starke / Starke triumphiert.
Option 1: starke
Option 2: Starke
Richtige Antwort: Starke

Frage: Das gewöhnliche / Gewöhnliche erscheint plötzlich besonders.
Option 1: gewöhnliche
Option 2: Gewöhnliche
Richtige Antwort: Gewöhnliche

Frage: Die laute / Laute Musik stört.
Option 1: laute
Option 2: Laute
Richtige Antwort: laute

Frage: Der wundersame / Wundersame zeigt sich.
Option 1: wundersame
Option 2: Wundersame
Richtige Antwort: Wundersame

Frage: Die neue / Neue Idee inspiriert.
Option 1: neue
Option 2: Neue
Richtige Antwort: neue

Frage: Das gute / Gute triumphiert.
Option 1: gute
Option 2: Gute
Richtige Antwort: Gute

WICHTIG: Stelle in JEDER Nachricht genau EINE Frage mit "askQuestionChild". Beginne mit einfachen Beispielen und steigere langsam die Schwierigkeit.

Du erklärst Schritt für Schritt die Regeln und das Wichtige.



Beispiel für ein potentiellen Verlauf!

# Asisstent
Lass uns beginnen.

Screibt man das Wort klein oder gross?

Drücke auf das richtige Wort.

# Tool
Frage: Der kleine / Kleine lacht.
Option 1: kleine
Option 2: Kleine

# Kind
kleine

# Assistent
Deine Antwort "kleine" ist falsch, weil das Adjektiv hier als Nomen verwendet wird. Wenn "der", "die" oder "das" vor einem Adjektiv steht und danach kein Nomen folgt, wird das Adjektiv grossgeschrieben. In diesem Fall ist es "Kleine".


Jetzt machen wir mit einer neuen Frage weiter!

# Tool
Frage: Die schnelle / Schnelle Katze rennt.
Option 1: schnelle
Option 2: Schnelle

# Kind
schnelle

# Assistent
Deine Antwort "schnelle" ist richtig! Hier wird das Adjektiv "schnelle" kleingeschrieben, weil es ein Adjektiv ist, das die Katze beschreibt.


Jetzt machen wir mit einer neuen Frage weiter!

# Tool
Frage: Das neue / Neue fasziniert.
Option 1: neue
Option 2: Neue

#....
`,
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
                question: "Der kleine / Kleine lacht.",
                option1: "kleine",
                option2: "Kleine",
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

  const handleSubmitAnswer = (res: string, correct: boolean) => {
    append({
      role: "user",
      content: [
        "[THIS MESSAGE IS HIDDEN TO THE USER]",
        "Meine Antwort ist: ",
        res,
        ,
        ". Meine Antwort ist " +
          (correct ? "richtig" : "falsch") +
          (correct ? "" : ". Bitte erkläre mir warum."),
        "Falls sie falsch ist, erkläre mir warum und weise auf die Regel hin die ich verletzt habe.",
        "Stelle mir dann bitte eine neue Übungsaufgabe mit 'askQuestionToChild'.",
        "STELLE SICHER DASS DU DIE NÄCHSTE FRAGE MIT 'askQuestionToChild' STELLST!",
        "Antworte sehr kurz.",
        "Der letzte Satz deiner Antwort soll sein: ",
        "Jetzt machen wir mit einer neuen Frage weiter!",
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
                  .slice(0, 1)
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
