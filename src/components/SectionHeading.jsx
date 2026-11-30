// Eyebrow + 100px heading (+ optional intro paragraph) used by most inner-page sections.
export default function SectionHeading({ id, eyebrow, title, text, textWidth }) {
  return (
    <div className="sheading">
      <div className="sheading__top">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id} className="h-lg">
          {title}
        </h2>
      </div>
      {text && (
        <p className="body-lg" style={textWidth ? { maxWidth: textWidth } : undefined}>
          {text}
        </p>
      )}
    </div>
  );
}
