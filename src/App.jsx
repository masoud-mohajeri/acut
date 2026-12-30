import { useEffect, useRef, useState } from "react";
import Modal from "./components/Modal";
import PrizeWheel from "./components/PrizeWheel";
import { prizes } from "./data/prizes";
import { getWeightedPrize } from "./hooks/useWeightedPrize";
import spinnerSound from "./assets/spinner.mp3";

const SPIN_DURATION = 3000;
const RESULT_DELAY = 1000;

export default function App() {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [isAwaitingResult, setIsAwaitingResult] = useState(false);
  const [modal, setModal] = useState(null);
  const spinTimeout = useRef(null);
  const resultTimeout = useRef(null);
  const spinnerAudio = useRef(null);

  useEffect(
    () => () => {
      window.clearTimeout(spinTimeout.current);
      window.clearTimeout(resultTimeout.current);
      spinnerAudio.current?.pause();
    },
    [],
  );

  function startSpinnerSound() {
    // The local /src/assets/spinner.mp3 track is looped only while the wheel spins.
    const audio = new Audio(spinnerSound);
    audio.loop = true;
    audio.volume = 0.18;
    spinnerAudio.current = audio;
    audio.play().catch(() => {});
  }

  function stopSpinnerSound() {
    if (!spinnerAudio.current) return;
    spinnerAudio.current.pause();
    spinnerAudio.current.currentTime = 0;
    spinnerAudio.current = null;
  }

  function handleSpin() {
    if (isSpinning || isAwaitingResult) return;
    // Pick the weighted winner *before* animation so its segment can land at the pointer.
    const winner = getWeightedPrize(prizes);
    const winnerIndex = prizes.findIndex((prize) => prize.id === winner.id);
    const segmentAngle = 360 / prizes.length;
    const winnerCenter = winnerIndex * segmentAngle + segmentAngle / 2;
    const currentNormalized = ((rotation % 360) + 360) % 360;
    const destinationNormalized = (360 - winnerCenter) % 360;
    const finalAdjustment =
      (destinationNormalized - currentNormalized + 360) % 360;
    const turns = 10 + Math.floor(Math.random() * 6);
    // This angle puts the selected segment's center directly beneath the fixed top pointer.
    const finalRotation = rotation + turns * 360 + finalAdjustment;
    setIsSpinning(true);
    setRotation(finalRotation);
    startSpinnerSound();
    spinTimeout.current = window.setTimeout(() => {
      stopSpinnerSound();
      setIsSpinning(false);
      setIsAwaitingResult(true);
      resultTimeout.current = window.setTimeout(() => {
        setIsAwaitingResult(false);
        setModal({ variant: "winner", prize: winner });
      }, RESULT_DELAY);
    }, SPIN_DURATION);
  }

  return (
    <main className="app-shell" dir="rtl">
      <div className="ambient ambient--one" />
      <div className="ambient ambient--two" />
      <section className="mobile-frame">
        <header className="topbar">
          <div className="brand-mark" aria-hidden="true">
            <span>A</span>
            <span>C</span>
          </div>
          <div className="brand-copy">
            <p>گردونه اختصاصی مشتریان</p>
            <h1>
              آرایشگاه <b>Montix</b> علیرضا منتقمی
            </h1>
          </div>
          <div className="sparkle" aria-hidden="true">
            ✦
          </div>
        </header>
        <div className="intro">
          <span>شانس امروز شما</span>
          <p>برای دیدن جایزه‌تان، گردونه را بچرخانید</p>
        </div>
        <PrizeWheel
          prizes={prizes}
          rotation={rotation}
          isSpinning={isSpinning || isAwaitingResult}
          onSegmentClick={(prize) => setModal({ variant: "preview", prize })}
        />
        <section className="spin-panel" aria-label="کنترل گردونه">
          <button
            className="spin-button"
            type="button"
            onClick={handleSpin}
            disabled={isSpinning || isAwaitingResult}
          >
            <span className="spin-button__glint" />
            <span>
              {isSpinning
                ? "در حال چرخش..."
                : isAwaitingResult
                  ? "در حال بررسی..."
                  : "بچرخون"}
            </span>
            <small>
              {isSpinning || isAwaitingResult
                ? "شانس با شماست"
                : "شانس خودتو امتحان کن"}
            </small>
          </button>
          <p className="helper-text">
            روی هر بخش از گردونه بزن و جزئیات جایزه را ببین
          </p>
        </section>
        <footer className="footer-note">
          <span>✦</span> با عشق برای مشتریان Montix <span>✦</span>
        </footer>
      </section>
      {modal && (
        <Modal
          variant={modal.variant}
          prize={modal.prize}
          onClose={() => setModal(null)}
        />
      )}
    </main>
  );
}
