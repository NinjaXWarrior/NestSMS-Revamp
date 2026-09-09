"use client";

import { useState } from "react";
import { SMS_TEMPLATES } from "@/constants/sms-tools";
import { transliterateNepali } from "@/lib/nepali-transliterator";
import CharacterGrid from "./CharacterGrid";
import UnicodeChecker from "./UnicodeChecker";

export default function UnicodeToolClient() {
  const [message, setMessage] = useState(SMS_TEMPLATES[0].body);
  const [activeTemplateId, setActiveTemplateId] = useState<string | null>(SMS_TEMPLATES[0].id);
  const [typeInNepali, setTypeInNepali] = useState(false);

  const handleTemplateSelect = (body: string, templateId: string) => {
    setMessage(body);
    setActiveTemplateId(templateId);
  };

  const handleMessageChange = (
    newMessage: string,
    event?: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    if (!typeInNepali || !event) {
      setMessage(newMessage);
      setActiveTemplateId(null);
      return;
    }

    const cursorPosition = event.target.selectionStart;
    const isInsertion = newMessage.length > message.length;
    const insertedChar = isInsertion ? newMessage[cursorPosition - 1] : "";

    // Check if the user typed a space or punctuation
    if (insertedChar && /[\s,.\-!?;:'"()]/.test(insertedChar)) {
      const textBeforeCursor = newMessage.slice(0, cursorPosition - 1);
      const match = textBeforeCursor.match(/[a-zA-Z0-9]+$/);

      if (match) {
        const word = match[0];
        const startIndex = match.index!;
        const transliterated = transliterateNepali(word);

        const updatedMessage =
          newMessage.slice(0, startIndex) + transliterated + newMessage.slice(cursorPosition - 1);

        setMessage(updatedMessage);
        setActiveTemplateId(null);

        // Restore cursor position after React updates the DOM
        setTimeout(() => {
          const textarea = event.target;
          if (textarea) {
            const newCursorPos = startIndex + transliterated.length + 1;
            textarea.setSelectionRange(newCursorPos, newCursorPos);
          }
        }, 0);
        return;
      }
    }

    setMessage(newMessage);
    setActiveTemplateId(null);
  };

  return (
    <div className="flex flex-col gap-8">
      <UnicodeChecker
        message={message}
        onMessageChange={handleMessageChange}
        activeTemplateId={activeTemplateId}
        onTemplateSelect={handleTemplateSelect}
        typeInNepali={typeInNepali}
        onTypeInNepaliChange={setTypeInNepali}
      />
      <CharacterGrid message={message} />
    </div>
  );
}
