import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const questions = [
  { q: "Who fell in love first?", options: ["Me 😌","You 😍","Both 💞","Still falling"] },
  { q: "Perfect date?", options: ["Netflix","Long Drive","Cafe","Long talks"] },
  { q: "Who says sorry first?", options: ["Me","You","Nobody","Depends 😅"] },
  { q: "Favorite emoji for love?", options: ["❤️","💖","💘","😍"] },
  { q: "What you love most about them?", input: true },
  { q: "Your cutest memory?", input: true },
  { q: "One thing you can’t live without in them?", input: true },
  { q: "A song that reminds you of them?", input: true },
  { q: "One message for this Valentine 💌", input: true },
];

const FloatingHearts = () => (
  <div className="fixed inset-0 z-0 pointer-events-none">
    {[...Array(35)].map((_, i) => (
      <div
        key={i}
        className="heart"
        style={{
          left: `${Math.random() * 100}%`,
          animationDuration: `${6 + Math.random() * 6}s`,
        }}
      />
    ))}
  </div>
);

export default function App() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ answers: [] });
  const audioRef = useRef(null);

  // ✅ AUTOPLAY MUSIC
  useEffect(() => {
    const playMusic = async () => {
      try {
        await audioRef.current.play();
      } catch (e) {
        document.addEventListener("click", () => audioRef.current.play(), {
          once: true,
        });
      }
    };
    playMusic();
  }, []);

  const coupleName = (a, b) => {
    if (!a || !b) return "";
    return (
      a.slice(0, Math.ceil(a.length / 2)) +
      b.slice(Math.floor(b.length / 2))
    );
  };

  const handleInput = (e) => {
    const f = { ...form, [e.target.name]: e.target.value };
    f.couple = coupleName(f.your, f.partner);
    setForm(f);
  };

  const answer = (a) => {
    setForm({ ...form, answers: [...form.answers, a] });
    setStep(step + 1);
  };

  return (
    <div className="h-screen flex items-center justify-center relative">
      <FloatingHearts />
      <audio ref={audioRef} src="/love.mp3" loop preload="auto" />

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div className="card" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-2xl mb-4 font-bold">
              Create a Valentine Surprise 💌
            </h1>

            <input name="your" placeholder="Your Name" className="input" onChange={handleInput} />
            <input name="partner" placeholder="Partner Name" className="input" onChange={handleInput} />

            {form.couple && (
              <div className="text-pink-600 font-bold mb-2 animate-pulse">
                Couple Name: {form.couple} 💖
              </div>
            )}

            <button className="btn" onClick={() => setStep(1)}>
              Start Love Journey ❤️
            </button>
          </motion.div>
        )}

        {step > 0 && step <= questions.length && (
          <QuestionCard key={step} data={questions[step - 1]} onAnswer={answer} />
        )}

        {step === questions.length + 1 && (
          <FinalSurprise form={form} />
        )}
      </AnimatePresence>
    </div>
  );
}

function QuestionCard({ data, onAnswer }) {
  const [val, setVal] = useState("");

  return (
    <motion.div className="card" initial={{ x: 200, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
      <h2 className="text-xl mb-4">{data.q}</h2>

      {data.options?.map((o, i) => (
        <button key={i} className="option" onClick={() => onAnswer(o)}>
          {o}
        </button>
      ))}

      {data.input && (
        <>
          <input className="input" onChange={(e) => setVal(e.target.value)} />
          <button className="btn" onClick={() => onAnswer(val)}>Next 💘</button>
        </>
      )}
    </motion.div>
  );
}

function FinalSurprise({ form }) {
  return (
    <motion.div
      className="card"
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
    >
      <h1 className="text-2xl font-bold text-pink-600 mb-3">
        💖 A Love Letter For {form.partner} 💖
      </h1>

      <div className="text-left text-sm space-y-2 max-h-60 overflow-y-auto">
        {form.answers.map((a, i) => (
          <p key={i}>❤️ {a}</p>
        ))}
      </div>

      <h2 className="mt-4 font-bold text-pink-700 text-lg animate-pulse">
        Forever Yours,<br /> {form.couple}
      </h2>
    </motion.div>
  );
}
