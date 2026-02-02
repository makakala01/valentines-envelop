import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

export default function App() {
  const [opened, setOpened] = useState(false);
  const [step, setStep] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const t = setTimeout(() => setOpened(true), 900);
    return () => clearTimeout(t);
  }, []);

  const moveNoButton = () => {
    const x = Math.random() * 120 - 60;
    const y = Math.random() * 80 - 40;
    setNoPos({ x, y });
  };

  return (
    <div style={styles.page}>
      {!opened ? (
        <div style={styles.envelopeClosed}>💌</div>
      ) : (
        <div style={styles.envelope}>
          <div style={styles.envelopeFlap}></div>

          <div style={styles.card}>
            {step === 0 && (
              <>
                <h1 style={styles.title}>Will you be my Valentine? 💖</h1>
                <div style={styles.buttons}>
                  <button style={styles.yes} onClick={() => setStep(5)}>
                    Yes 💕
                  </button>
                  <button
                    style={{
                      ...styles.no,
                      transform: `translate(${noPos.x}px, ${noPos.y}px)`,
                      transition: "transform 0.3s ease",
                    }}
                    onMouseEnter={moveNoButton}
                    onClick={() => setStep(1)}
                  >
                    No 🙈
                  </button>
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <h1 style={styles.title}>Are you sure? 😏</h1>
                <div style={styles.buttons}>
                  <button style={styles.yes} onClick={() => setStep(5)}>
                    Okay yes 💕
                  </button>
                  <button style={styles.no} onClick={() => setStep(2)}>
                    Still no 😅
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h1 style={styles.title}>Like… REALLY sure? 🥺</h1>
                <div style={styles.buttons}>
                  <button style={styles.yes} onClick={() => setStep(3)}>
                    Maybe… 🤔
                  </button>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h1 style={styles.title}>What if I bring chocolate? 🍫</h1>
                <div style={styles.buttons}>
                  <button style={styles.yes} onClick={() => setStep(4)}>
                    Hmmm 👀
                  </button>
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <h1 style={styles.title}>Okay last chance 😌</h1>
                <div style={styles.buttons}>
                  <button style={styles.yes} onClick={() => setStep(5)}>
                    YES 😍
                  </button>
                </div>
              </>
            )}

            {step === 5 && (
              <>
                <h1 style={styles.title}>YAAAY!! 🥰💘</h1>
                <p style={styles.text}>Best Valentine ever 💞</p>
                <img
                  src="https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif"
                  alt="happy"
                  style={styles.image}
                />
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #ff9a9e, #fad0c4)",
    fontFamily: "Arial, sans-serif",
  },
  envelopeClosed: {
    width: 200,
    height: 130,
    background: "#e63946",
    borderRadius: 12,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: 48,
    color: "white",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    animation: "pulse 1.5s infinite",
  },
  envelope: {
    position: "relative",
    width: 360,
    background: "#e63946",
    borderRadius: 18,
    paddingTop: 60,
    paddingBottom: 24,
    boxShadow: "0 25px 45px rgba(0,0,0,0.35)",
    animation: "fadeUp 0.8s ease",
  },
  envelopeFlap: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    margin: "auto",
    width: 0,
    height: 0,
    borderLeft: "180px solid transparent",
    borderRight: "180px solid transparent",
    borderBottom: "70px solid #d62839",
    zIndex: 2,
  },
  card: {
    background: "white",
    margin: "0 auto",
    width: 320,
    padding: 24,
    borderRadius: 14,
    textAlign: "center",
    position: "relative",
    zIndex: 1,
    animation: "slideUp 0.6s ease",
  },
  title: {
    color: "#e63946",
    marginBottom: 18,
  },
  text: {
    marginBottom: 16,
    fontSize: 16,
  },
  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: 14,
    flexWrap: "wrap",
  },
  yes: {
    padding: "10px 20px",
    borderRadius: 22,
    border: "none",
    background: "#ff477e",
    color: "white",
    fontSize: 14,
    cursor: "pointer",
  },
  no: {
    padding: "10px 20px",
    borderRadius: 22,
    border: "none",
    background: "#adb5bd",
    color: "white",
    fontSize: 14,
    cursor: "pointer",
  },
  image: {
    width: "100%",
    borderRadius: 12,
    marginTop: 12,
  },
};
