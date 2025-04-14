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
Frage: Alles interessante / Interessante wurde gezeigt.  
Option 1: interessante  
Option 2: Interessante  
Richtige Antwort: Interessante

Frage: Einige spannende / Spannende Entwicklungen sind geplant.  
Option 1: spannende  
Option 2: Spannende  
Richtige Antwort: spannende

Frage: Genug gute / Gute Gründe wurden genannt.  
Option 1: gute  
Option 2: Gute  
Richtige Antwort: gute

Frage: Weniger interessante / Interessante Beiträge waren dabei.  
Option 1: interessante  
Option 2: Interessante  
Richtige Antwort: interessante

Frage: Etwas trauriges / Trauriges beschäftigte sie lange.  
Option 1: trauriges  
Option 2: Trauriges  
Richtige Antwort: Trauriges

Frage: Der kluge / Kluge gewinnt das Spiel.  
Option 1: kluge  
Option 2: Kluge  
Richtige Antwort: Kluge

Frage: Wenig hilfreiches / Hilfreiches konnte man finden.  
Option 1: hilfreiches  
Option 2: Hilfreiches  
Richtige Antwort: Hilfreiches

Frage: Einige wichtige / Wichtige Fragen bleiben offen.  
Option 1: wichtige  
Option 2: Wichtige  
Richtige Antwort: wichtige

Frage: Solche hilfreichen / Hilfreichen Tipps sind Gold wert.  
Option 1: hilfreichen  
Option 2: Hilfreichen  
Richtige Antwort: hilfreichen

Frage: Mehrere kluge / Kluge Vorschläge wurden diskutiert.  
Option 1: kluge  
Option 2: Kluge  
Richtige Antwort: kluge

Frage: Kein neuer / Neuer Vorschlag überzeugte.  
Option 1: neuer  
Option 2: Neuer  
Richtige Antwort: neuer

Frage: Alles wichtige / Wichtige wurde erklärt.  
Option 1: wichtige  
Option 2: Wichtige  
Richtige Antwort: Wichtige

Frage: Solch ein guter / Guter Moment ist selten.  
Option 1: guter  
Option 2: Guter  
Richtige Antwort: guter

Frage: Nichts neues / Neues wurde beschlossen.  
Option 1: neues  
Option 2: Neues  
Richtige Antwort: Neues

Frage: Kein guter / Guter Plan wurde präsentiert.  
Option 1: guter  
Option 2: Guter  
Richtige Antwort: guter

Frage: Wenig gutes / Gutes war an dem Vorschlag.  
Option 1: gutes  
Option 2: Gutes  
Richtige Antwort: Gutes

Frage: Einige neue / Neue Funktionen wurden hinzugefügt.  
Option 1: neue  
Option 2: Neue  
Richtige Antwort: neue

Frage: Kein verständlicher / Verständlicher Grund wurde genannt.  
Option 1: verständlicher  
Option 2: Verständlicher  
Richtige Antwort: verständlicher

Frage: Mehr interessante / Interessante Beiträge erscheinen bald.  
Option 1: interessante  
Option 2: Interessante  
Richtige Antwort: interessante

Frage: Weniger gute / Gute Ideen wurden eingebracht.  
Option 1: gute  
Option 2: Gute  
Richtige Antwort: gute

Frage: Alles schöne / Schöne verblasst mit der Zeit.  
Option 1: schöne  
Option 2: Schöne  
Richtige Antwort: Schöne

Frage: Allerei seltsame / Seltsame Dinge lagen herum.  
Option 1: seltsame  
Option 2: Seltsame  
Richtige Antwort: seltsame

Frage: Die schnelle / Schnelle gewinnt das Rennen.  
Option 1: schnelle  
Option 2: Schnelle  
Richtige Antwort: Schnelle

Frage: Mehr hilfreiche / Hilfreiche Tipps braucht man.  
Option 1: hilfreiche  
Option 2: Hilfreiche  
Richtige Antwort: hilfreiche

Frage: Alles bekannte / Bekannte ist langweilig geworden.  
Option 1: bekannte  
Option 2: Bekannte  
Richtige Antwort: Bekannte

Frage: Nichts gutes / Gutes kam dabei heraus.  
Option 1: gutes  
Option 2: Gutes  
Richtige Antwort: Gutes

Frage: Mehr interessantes / Interessantes wird folgen.  
Option 1: interessantes  
Option 2: Interessantes  
Richtige Antwort: Interessantes

Frage: Einige schöne / Schöne Tage liebe ich.  
Option 1: schöne  
Option 2: Schöne  
Richtige Antwort: schöne

Frage: Weniger hilfreiches / Hilfreiches stand im Dokument.  
Option 1: hilfreiches  
Option 2: Hilfreiches  
Richtige Antwort: Hilfreiches

Frage: Der starke / Starke beeindruckt uns.  
Option 1: starke  
Option 2: Starke  
Richtige Antwort: Starke

Frage: Etwas spannendes / Spannendes passierte im Film.  
Option 1: spannendes  
Option 2: Spannendes  
Richtige Antwort: Spannendes

Frage: Allerei komische / Komische Vorfälle ereigneten sich.  
Option 1: komische  
Option 2: Komische  
Richtige Antwort: komische

Frage: Etwas schönes / Schönes sah ich im Schaufenster.  
Option 1: schönes  
Option 2: Schönes  
Richtige Antwort: Schönes

Frage: Allerei lustige / Lustige Ideen kamen auf.  
Option 1: lustige  
Option 2: Lustige  
Richtige Antwort: lustige

Frage: Genug hilfreiche / Hilfreiche Ideen waren vorhanden.  
Option 1: hilfreiche  
Option 2: Hilfreiche  
Richtige Antwort: hilfreiche

Frage: Viele junge / Junge Menschen engagieren sich.  
Option 1: junge  
Option 2: Junge  
Richtige Antwort: junge

Frage: Genug kluge / Kluge Köpfe arbeiteten daran.  
Option 1: kluge  
Option 2: Kluge  
Richtige Antwort: kluge

Frage: Mehrere hilfreiche / Hilfreiche Tools wurden genutzt.  
Option 1: hilfreiche  
Option 2: Hilfreiche  
Richtige Antwort: hilfreiche

Frage: Viele bekannte / Bekannte waren anwesend.  
Option 1: bekannte  
Option 2: Bekannte  
Richtige Antwort: bekannte

Frage: Genug neue / Neue Argumente wurden vorgebracht.  
Option 1: neue  
Option 2: Neue  
Richtige Antwort: neue

Frage: Mehrere gute / Gute Gründe sprechen dafür.  
Option 1: gute  
Option 2: Gute  
Richtige Antwort: gute

Frage: Viele kluge / Kluge Köpfe arbeiten daran.  
Option 1: kluge  
Option 2: Kluge  
Richtige Antwort: kluge

WICHTIG: Stelle in JEDER Nachricht genau EINE Frage mit "askQuestionChild". Beginne mit einfachen Beispielen und steigere langsam die Schwierigkeit.

Du erklärst Schritt für Schritt die Regeln und das Wichtige.

Wenn das Kind die Fragen richtig beantwortet, kannst du auch schwierigere Aufgaben stellen. Umgekehrt, wenn vieles Falsch ist, kannst du es einfacher machen. 

Die Kinder sind 7-8 Jahre alt, stelle sicher, dass die Aufgaben dafür angepasst sind.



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
