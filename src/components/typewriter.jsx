import { useEffect, useState } from "react";

export default function TypewriterText() {
  const fullText = [
    { text: "I'm John Martin Mendez, a ", bold: false },
    { text: "21-year old student", bold: true },
    { text: " and freelancer specializing in ", bold: false },
    { text: "graphic design", bold: true },
    { text: " and ", bold: false },
    { text: "UI/UX", bold: true },
    {
      text: ". Through experience, I had the chance to develop my creative skills, allowing me to gain the expertise you are looking for.",
      bold: false,
    },
  ];

  const [displayedText, setDisplayedText] = useState([]);
  const speed = 20; // typing speed in ms

  useEffect(() => {
    let chunkIndex = 0; // which chunk we are typing
    let charIndex = 0; // which char in the chunk
    const interval = setInterval(() => {
      const currentChunk = fullText[chunkIndex];
      const newChar = currentChunk.text.charAt(charIndex);

      if (newChar) {
        setDisplayedText((prev) => {
          const prevCopy = [...prev];
          if (!prevCopy[chunkIndex])
            prevCopy[chunkIndex] = { text: "", bold: currentChunk.bold };
          prevCopy[chunkIndex].text += newChar;
          return prevCopy;
        });
        charIndex++;
      } else {
        // move to next chunk
        chunkIndex++;
        charIndex = 0;
        if (chunkIndex >= fullText.length) clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, []);

  return (
    <p className='intro'>
      {displayedText.map((chunk, i) => (
        <span key={i} style={{ fontWeight: chunk.bold ? "bold" : "normal" }}>
          {chunk.text}
        </span>
      ))}
    </p>
  );
}
