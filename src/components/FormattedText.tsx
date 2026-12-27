import React from 'react';

interface FormattedTextProps {
  text: string;
}

const INLINE_SEGMENT_REGEX = /(`[^`\n]+`|\*\*[^*\n]+?\*\*)/g;

/**
 * Renders inline **bold** and `code` markers into <strong> and <code> elements
 * without using dangerouslySetInnerHTML.
 */
export const FormattedText: React.FC<FormattedTextProps> = ({ text }) => {
  if (!text.includes('**') && !text.includes('`')) {
    return <>{text}</>;
  }

  const parts = text.split(INLINE_SEGMENT_REGEX);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code key={idx} className="font-mono-tech text-[0.92em] break-words">
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx} className="font-semibold">
              <FormattedText text={part.slice(2, -2)} />
            </strong>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
};
