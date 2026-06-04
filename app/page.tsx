"use client";

import { useMemo, useState } from "react";

type ChoiceValue = "message" | "friends" | "think";
type Choice = { label: string; value: ChoiceValue };

type Slide = {
  title?: string;
  lines?: string[];
  highlight?: string;
  softLines?: string[];
  button?: string; // optional now (final slide uses choices)
  isEnd?: boolean;
  showHeart?: boolean;
  choices?: Choice[];
};

export default function Home() {
  // ✅ Put your Instagram profile link here
  const INSTAGRAM_LINK = "https://www.instagram.com/alachahtour99";

  const slides = useMemo<Slide[]>(
    () => [
      {
        title: "I built this with you in mind.",
        lines: [
          "I’m writing your name here on purpose.",
          "✨ Samar Sassi ✨",
          "My name is Ala.",
          "And I made something small for you 🤍",
        ],
        button: "Continue",
      },
      {
        lines: [
          "I’m not very good at expressing my feelings,",
          "especially the first time. 😅",
        ],
        button: "Continue",
      },
      {
        lines: ["So instead of trying to find the perfect words… ✨"],
        button: "Continue",
      },
      {
        lines: ["I decided to use the thing I’m actually good at. 💻"],
        button: "Continue",
      },
      {
        lines: ["This is just my way", "of being honest with you. 🤍"],
        button: "Continue",
      },
      {
        lines: [
          "I was searching for someone close to my habits 🌙",
          "someone who could feel the same things I feel,",
          "especially when life gets complicated.",
          "From the first time I saw your profile, 💫",
          "I found myself wanting to know you more and more.",
          "Usually I don’t move fast with people,",
          "but this time I kept coming back to your posts and photos,",
          "seeing them again and again like it was the first time. ❤️",
        ],
        button: "Continue",
      },
      {
        lines: [
          "I think you look so beautiful. 🌸",
          "And not just that",
          "I’m really curious about your personality.",
        ],
        button: "Continue",
        showHeart: true,
      },
      {
        lines: [
          "I’d really like to get to know you,",
          "slowly and naturally. 🌿",
          "We could be friends,",
          "talk, discover each other,",
          "and see where things go. 🙂",
        ],
        button: "Continue",
      },
      {
        lines: [
          "You feel like my type of person. ✨",
          "And I’d honestly love",
          "to know you better. 🙂",
        ],
        button: "Continue",
      },

      // ✅ FINAL SLIDE (interactive)
      {
        title: "How would you like to continue? 🙂",
        softLines: [
          "No pressure at all — choose what feels comfortable. 🤍",
          "(Choosing an option will notify me of your preference — only the option you picked.)",
        ],
        choices: [
          { label: "Message here 🙂", value: "message" },
          { label: "Let’s be friends first 🌿", value: "friends" },
          { label: "No pressure, I’ll think about it 🤍", value: "think" },
        ],
        isEnd: true,
      },
    ],
    [],
  );

  const [current, setCurrent] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [choice, setChoice] = useState<ChoiceValue | null>(null);

  const slide = slides[current];

  const next = () => {
    if (current >= slides.length - 1) return;
    setChoice(null); // reset choice when moving forward
    setLeaving(true);
    setTimeout(() => {
      setCurrent((c) => Math.min(c + 1, slides.length - 1));
      setLeaving(false);
    }, 220);
  };

  const prev = () => {
    if (current <= 0) return;
    setChoice(null); // reset choice when moving back
    setLeaving(true);
    setTimeout(() => {
      setCurrent((c) => Math.max(c - 1, 0));
      setLeaving(false);
    }, 220);
  };

  async function notifyChoice(v: ChoiceValue) {
    try {
      await fetch("/api/choice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ choice: v }),
      });
    } catch {
      // If it fails, we stay silent — the site still works.
    }
  }

  const onChoose = async (v: ChoiceValue) => {
    setChoice(v);

    // Notify (serverless) — choice + timestamp only
    await notifyChoice(v);

    // If they want to message, open Instagram
    if (v === "message") {
      window.open(INSTAGRAM_LINK, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <main className="container">
      <section
        className={`card ${leaving ? "leaving" : ""}`}
        aria-live="polite"
      >
        {slide.title && <h1>{slide.title}</h1>}

        {slide.lines?.map((t, i) => (
          <p key={i}>{t}</p>
        ))}

        {slide.highlight && <p className="highlight">{slide.highlight}</p>}

        {slide.softLines?.map((t, i) => (
          <p className="soft" key={i}>
            {t === "" ? <br /> : t}
          </p>
        ))}

        {slide.showHeart && <div className="tiny-heart">♥</div>}

        {/* ✅ If final slide has choices, show them. Otherwise show Back/Continue */}
        {slide.choices ? (
          <div className="choices">
            {slide.choices.map((c) => (
              <button
                key={c.value}
                onClick={() => onChoose(c.value)}
                disabled={leaving}
                className={`choiceBtn ${c.value === "message" ? "primary" : "softBtn"}`}
              >
                {c.label}
              </button>
            ))}

            {choice === "message" && (
              <p className="soft" style={{ marginTop: 14 }}>
                Perfect 🙂 If the link didn’t open, you can find me on
                Instagram.
              </p>
            )}

            {choice === "friends" && (
              <p className="soft" style={{ marginTop: 14 }}>
                That sounds great 🌿 We can start slow and just get to know each
                other 🙂
              </p>
            )}

            {choice === "think" && (
              <p className="soft" style={{ marginTop: 14 }}>
                Totally okay 🤍 Thank you for reading, and take your time 🙂
              </p>
            )}
          </div>
        ) : (
          <div className="actions">
            <button
              onClick={prev}
              disabled={current === 0 || leaving}
              className="backBtn"
            >
              Back
            </button>

            <button
              onClick={next}
              disabled={!!slide.isEnd || leaving}
              className="nextBtn"
            >
              {slide.button}
            </button>
          </div>
        )}

        <div className="dots" aria-label="Progress">
          {slides.map((_, i) => (
            <span key={i} className={`dot ${i === current ? "active" : ""}`} />
          ))}
        </div>
      </section>
    </main>
  );
}
