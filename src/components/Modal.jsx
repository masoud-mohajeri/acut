const confetti = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  left: `${5 + ((index * 17) % 88)}%`,
  delay: `${(index % 6) * 0.12}s`,
  color: ["#f8d36b", "#fff1bb", "#db3a26", "#ff9e37"][index % 4],
}));

export default function Modal({ variant = "preview", prize, onClose }) {
  const isWinner = variant === "winner";
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className={`modal-card ${isWinner ? "modal-card--winner" : "modal-card--preview"}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        {isWinner && (
          <div className="confetti" aria-hidden="true">
            {confetti.map((piece) => (
              <i
                key={piece.id}
                style={{
                  left: piece.left,
                  animationDelay: piece.delay,
                  background: piece.color,
                }}
              />
            ))}
          </div>
        )}
        <button
          className="modal-close"
          type="button"
          aria-label="بستن"
          onClick={onClose}
        >
          ×
        </button>
        <div className="modal-symbol" aria-hidden="true">
          {isWinner ? "✦" : "i"}
        </div>
        <p className="modal-kicker">
          {isWinner ? "گردونه جوایز Montix" : "شفافیت در انتخاب جایزه"}
        </p>
        <h2 id="modal-title">{isWinner ? "تبریک!" : "جزئیات گزینه"}</h2>
        {isWinner ? (
          <>
            <p className="winner-copy">شما برنده شدید</p>
            <p className="winner-prize">{prize.prize}</p>
            <p className="modal-description">{prize.description}</p>
          </>
        ) : (
          <div className="preview-details">
            <div>
              <span>گزینه</span>
              <strong>{prize.title}</strong>
            </div>
            <div>
              <span>جایزه</span>
              <strong>{prize.prize}</strong>
            </div>
            <p className="modal-description">{prize.description}</p>
          </div>
        )}
        <button className="modal-action" type="button" onClick={onClose}>
          {isWinner ? "عالیه، متوجه شدم" : "بستن جزئیات"}
        </button>
      </section>
    </div>
  );
}
