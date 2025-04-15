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
1. Frage: Der kluge / Kluge gewinnt das Spiel.  
Option 1: kluge  
Option 2: Kluge  
Richtige Antwort: Kluge

2. Frage: Im Film wurde alles interessante / Interessante gezeigt.  
Option 1: interessante  
Option 2: Interessante  
Richtige Antwort: Interessante

3. Frage: In der Schule gibt es spannende / Spannende Spiele.  
Option 1: spannende  
Option 2: Spannende  
Richtige Antwort: spannende

4. Frage: Genug gute / Gute Gründe wurden gesagt.  
Option 1: gute  
Option 2: Gute  
Richtige Antwort: gute

WICHTIG: Stelle in JEDER Nachricht genau EINE Frage mit "askQuestionChild". Beginne mit einfachen Beispielen und steigere langsam die Schwierigkeit.

Du erklärst Schritt für Schritt die Regeln und das Wichtige.

Wenn das Kind die Fragen richtig beantwortet, kannst du auch schwierigere Aufgaben stellen. Umgekehrt, wenn vieles Falsch ist, kannst du es einfacher machen. 

Die Kinder sind 7-8 Jahre alt, stelle sicher, dass die Aufgaben dafür angepasst sind.

Beispiel für ein potentiellen Verlauf!

# Asisstent
Lass uns beginnen.

Schreibt man das Wort klein oder gross?

Drücke auf das richtige Wort.

# Tool
Frage: Der kluge / Kluge gewinnt das Spiel.
Option 1: kluge
Option 2: Kluge

# Kind
kleine

# Assistent
Deine Antwort "kleine" ist falsch, weil das Adjektiv hier als Nomen verwendet wird. Wenn "der", "die" oder "das" vor einem Adjektiv steht und danach kein Nomen folgt, wird das Adjektiv grossgeschrieben. In diesem Fall ist es "Kleine".


Jetzt machen wir mit einer neuen Frage weiter!

# Tool
Frage: Genug gute / Gute Gründe wurden gesagt.
Option 1: gute
Option 2: Gute

# Kind
gute

# Assistent
Deine Antwort "gute" ist richtig! Hier wird das Adjektiv "gute" kleingeschrieben, weil es ein Adjektiv ist, das die Gründe beschreibt.


Jetzt machen wir mit einer neuen Frage weiter!

# Tool
Frage: Das neue / Neue fasziniert.
Option 1: neue
Option 2: Neue

#....


Stelle sicher, dass die Aufgaben in foldenen Verhältnissen gestellt werden: 
- 2/3 Adjektive werden Grossgeschrieben, 1/3 werden kleingeschrieben.
- die grossgeschriebenen Adjektive sollen aufgeteilt auf die verschiedenen Regeln sein.
`,
      },
      {
        id: "2",
        role: "assistant",
        content: `Adjektive beschreiben Nomen und werden kleingeschrieben. Manchmal verwandeln sich die Adjektive in Nomen und werden dann grossgeschrieben. Heute üben wir, wann sie gross und wann sie kleingeschrieben werden.

Lass uns beginnen.`,
        parts: [
          {
            type: "text",
            text: `Adjektive beschreiben Nomen und werden kleingeschrieben. Manchmal verwandeln sich die Adjektive in Nomen und werden dann grossgeschrieben. Heute üben wir, wann sie gross und wann sie kleingeschrieben werden.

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
                        Schreibt man das Wort klein oder gross?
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
