export function SectionHeader({ number, title }) {
  return (
    <>
      <p className="section-number">{number}</p>
      <h2 className="section-title">
        {title.map((line) => (
          <span key={line}>
            {line}
            <br />
          </span>
        ))}
      </h2>
    </>
  )
}
