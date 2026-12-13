export function RichText({ text }: { text: string }) {
  const paragraphs = text.split(/\n{2,}/);
  return (
    <>
      {paragraphs.map((para, i) => (
        <p key={i} className={i > 0 ? "mt-3" : undefined}>
          {para.split("\n").map((line, j) => (
            <span key={j}>
              {j > 0 && <br />}
              {line.split(/(\*\*[^*]+\*\*)/g).map((chunk, k) =>
                chunk.startsWith("**") && chunk.endsWith("**") ? (
                  <strong key={k}>{chunk.slice(2, -2)}</strong>
                ) : (
                  <span key={k}>{chunk}</span>
                ),
              )}
            </span>
          ))}
        </p>
      ))}
    </>
  );
}
