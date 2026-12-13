"use client";
import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { motion, MotionConfig } from "framer-motion";
import {
  Brain,
  ChevronDown,
  History,
  Moon,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
  Delete,
  Share2,
  Download,
  Check,
  Keyboard,
  Trash2,
  FastForward,
  Orbit,
  Copy,
  Zap,
} from "lucide-react";
import confetti from "canvas-confetti";
import { Face, Doodles } from "../components/Art";
import { Panel } from "../components/Panel";
import { modes, intros, dialogue } from "../lib/dialogue";
import { solve, normalize } from "../lib/math";
import { edit, keys, keyboard } from "../lib/input";
import { card, type Entry } from "../lib/share";

const defaults = {
  mode: 0,
  sound: false,
  dark: false,
  level: 500,
  space: false,
  history: [] as Entry[],
  badges: [] as string[],
};
const awards = [
  "First thought",
  "Lost in space",
  "Zero consequences",
  "Existential employee",
  "Decimal detective",
  "Professional worrier",
  "Button enthusiast",
  "Accidental genius",
  "Overtime champion",
];
const storage = "overthinking-v1";
const base = process.env.NEXT_PUBLIC_BASE_PATH;
const panels = [
  "Personality",
  "History",
  "Achievements",
  "Share result",
  "Keyboard shortcuts",
] as const;
type Popup = (typeof panels)[number];

export default function Calculator() {
  const [prefs, setPrefs] = useState(defaults);
  const { mode, sound, dark, level, space, history, badges } = prefs;
  const [ready, setReady] = useState(false);
  const [dialog, setDialog] = useState<Popup>();
  const [input, setInput] = useState("");
  const [answer, setAnswer] = useState<Entry>();
  const [error, setError] = useState(false);
  const [thought, say] = useState("");
  const [progress, setProgress] = useState(0);
  const [heat, setHeat] = useState(12);
  const [toast, setToast] = useState("");
  const [shaking, shake] = useState(false);
  const [blink, setBlink] = useState(false);
  const [dodge, setDodge] = useState(false);
  const [image, setImage] = useState("");
  const [copied, setCopied] = useState(false);
  const time = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const popup = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const finish = useRef<null | (() => void)>(null);
  const recent = useRef<number[]>([]);
  const taps = useRef(0);
  const audio = useRef<AudioContext | null>(null);
  const screen = useRef<HTMLOutputElement>(null);
  const busy = progress > 0;
  const normal = mode === 9;
  function update(values: Partial<typeof defaults>) {
    setPrefs((p) => ({ ...p, ...values }));
  }
  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem(storage) || "{}");
      if (
        modes[data.mode] &&
        Array.isArray(data.history) &&
        Array.isArray(data.badges)
      )
        setPrefs({ ...defaults, ...data });
    } catch {}
    setReady(true);
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator)
      navigator.serviceWorker.register(base + "/sw.js").catch(() => {});
    return () => {
      clearInterval(time.current);
      clearTimeout(popup.current);
    };
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem(storage, JSON.stringify(prefs));
      } catch {}
  }, [prefs, ready]);
  useEffect(() => {
    if (screen.current) screen.current.scrollLeft = screen.current.scrollWidth;
  }, [input, answer]);
  function notify(message: string, duration = 2350) {
    clearTimeout(popup.current);
    setToast(message);
    popup.current = setTimeout(() => setToast(""), duration);
  }
  function beep(hz = 340, force = false) {
    if (!(force || sound) || !window.AudioContext) return;
    try {
      const a = (audio.current ??= new AudioContext());
      void a.resume();
      const o = a.createOscillator(),
        g = a.createGain();
      o.type = "triangle";
      o.frequency.value = hz;
      o.frequency.exponentialRampToValueAtTime(hz * 1.65, a.currentTime + 0.09);
      g.gain.setValueAtTime(0.09, a.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.15);
      o.connect(g).connect(a.destination);
      o.start();
      o.stop(a.currentTime + 0.16);
    } catch {}
  }
  function cancel() {
    clearInterval(time.current);
    finish.current = null;
    setProgress(0);
    setDodge(false);
  }
  function calculate() {
    const expression = input || "0";
    const result = solve(expression);
    const repeats = history.findIndex((h) => h.expression !== expression);
    const repeat = repeats < 0 ? history.length : repeats;
    const { lines, hard, final } = dialogue(expression, mode, repeat);
    const comment =
      (expression === "0÷0" ? final : result.error) ||
      (normal ? "Calculated instantly." : final);
    const entry = { expression, mode, value: result.value, comment };
    const now = Date.now();
    recent.current = [...recent.current.filter((t) => now - t < 10000), now];
    const burnout = recent.current.length >= 4;
    if (burnout && !normal)
      notify("Burnout warning! I’m legally entitled to a biscuit.");
    const universe = expression === "42";
    const badge = universe
      ? 1
      : result.zero
        ? 2
        : burnout
          ? 3
          : !history.length
            ? 0
            : Math.random() < 0.23
              ? 4 + Math.floor(Math.random() * 5)
              : -1;
    function done() {
      cancel();
      setInput(expression);
      setAnswer(entry);
      setError(!!result.error);
      say(comment);
      setHeat(
        normal
          ? 0
          : result.error
            ? 97
            : Math.min(78, 16 + repeat * 13 + (hard ? 21 : 0)),
      );
      const unlocked = badge >= 0 && !badges.includes(awards[badge]);
      update({
        history: [entry, ...history].slice(0, 60),
        space: space || universe,
        badges: unlocked ? [...badges, awards[badge]] : badges,
      });
      if (unlocked && !normal && !burnout)
        notify("🏆  Unlocked · " + awards[badge]);
      if (result.zero && !normal) {
        shake(true);
        setTimeout(() => shake(false), 550);
      }
      if (!normal && !result.error) {
        beep(660);
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
          void confetti({
            particleCount: 44,
            spread: 82,
            origin: { y: 0.55 },
            colors: ["#f88469", "#eec353", "#be9cf3", "#a5c687"],
            disableForReducedMotion: true,
          });
      }
    }
    if (normal || level === 0) {
      done();
      return;
    }
    setAnswer(undefined);
    setError(false);
    taps.current = 0;
    finish.current = done;
    setProgress(1);
    const duration = level * (hard ? 10 : 7);
    const start = performance.now();
    function narrate(i: number) {
      if (expression === "404") say("404 · Answer Not Found");
      else say(lines[i]);
    }
    narrate(0);
    if (!burnout && Math.random() < 0.14)
      notify("Existential crisis! If I round up, am I lying?", 1700);
    let step = 0;
    time.current = setInterval(() => {
      const ratio = (performance.now() - start) / duration;
      if (ratio >= 1) {
        done();
        return;
      }
      setProgress(Math.max(1, Math.ceil(ratio * 100)));
      setHeat(
        Math.min(
          100,
          Math.round(25 + ratio * 61 + (hard ? 25 : 0) + repeat * 6),
        ),
      );
      const i = Math.floor(ratio * lines.length);
      if (i !== step) {
        step = i;
        if (!taps.current) narrate(i);
      }
    }, 50);
  }
  function press(k: string) {
    beep(225 + keys.indexOf(k) * 12);
    if (k === "=") {
      if (busy) {
        taps.current++;
        say(
          ["I’m working on it!", "STOP POKING EQUALS.", "FINE. HERE."][
            Math.min(2, taps.current - 1)
          ],
        );
        if (taps.current >= 3) finish.current?.();
      } else calculate();
      return;
    }
    if (busy) cancel();
    const next = edit(input, k, error ? undefined : answer?.value);
    if (next.length > 96) {
      notify("96 characters is all my brain can hold.");
      return;
    }
    setInput(next);
    setAnswer(undefined);
    setError(false);
    say("");
    setHeat(Math.min(96, 12 + next.length * 4));
  }
  useLayoutEffect(() => {
    function down(e: KeyboardEvent) {
      if (dialog || e.altKey || e.ctrlKey || e.metaKey) return;
      if (
        e.key === "Enter" &&
        e.target instanceof HTMLButtonElement &&
        e.target.matches(":focus-visible") &&
        !e.target.closest(".keypad")
      )
        return;
      if (e.key === "?") {
        setDialog("Keyboard shortcuts");
        return;
      }
      const k = keyboard(e.key);
      if (k) {
        e.preventDefault();
        if (k !== "=" && e.target instanceof HTMLButtonElement) e.target.blur();
        press(k);
      }
    }
    function paste(e: ClipboardEvent) {
      if (dialog) return;
      const text = normalize(e.clipboardData?.getData("text") || "");
      if (!text || text.length > 96 || !/^[0-9π√²i+.×÷−^%()]+$/.test(text)) {
        notify("Paste a short math expression.");
        return;
      }
      cancel();
      setInput(text);
      setAnswer(undefined);
      say("");
      setError(false);
    }
    window.addEventListener("keydown", down);
    window.addEventListener("paste", paste);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("paste", paste);
    };
  });
  function choose(i: number) {
    finish.current?.();
    update({ mode: i });
    setDialog(undefined);
    say(intros[i]);
    setHeat(i === 9 ? 0 : 12);
  }
  async function share() {
    if (!answer) return;
    setImage(await card(answer, modes[answer.mode]));
    setCopied(false);
    setDialog("Share result");
  }
  const mood = blink
    ? "blink"
    : error || ((busy || input) && mode === 5) || heat > 87
      ? "angry"
      : busy
        ? "busy"
        : answer
          ? "happy"
          : mode === 3
            ? "tired"
            : "idle";
  const display = answer?.value || input || "0";
  const message = thought || intros[mode];
  const control = (name: string, icon: React.ReactNode, action: () => void) => (
    <button aria-label={name} title={name} onClick={action} className="round">
      {icon}
    </button>
  );
  return (
    <MotionConfig reducedMotion="user">
      <main
        className={
          (dark ? "dark " : "") +
          (space ? "space " : "") +
          (shaking ? "shake" : "")
        }
      >
        <header className="flex items-center justify-between">
          <h1 className="flex items-center">
            <img alt="" width="38" height="38" src={base + "/mark.svg"} />
            Overthinking Calculator
          </h1>
          <nav className="flex gap-2">
            {badges.includes(awards[1]) &&
              control("Toggle universe mode", <Orbit />, () =>
                update({ space: !space }),
              )}
            <button
              className="round history"
              aria-label="History"
              onClick={() => setDialog("History")}
            >
              <History />
              <span>History</span>
            </button>
            {control("Achievements", <Trophy />, () =>
              setDialog("Achievements"),
            )}
            {control(
              sound ? "Mute" : "Enable sound",
              sound ? <Volume2 /> : <VolumeX />,
              () => {
                update({ sound: !sound });
                if (!sound) beep(480, true);
              },
            )}
            {control(
              dark ? "Light theme" : "Dark theme",
              dark ? <Sun /> : <Moon />,
              () => update({ dark: !dark, space: false }),
            )}
          </nav>
        </header>
        <div className="stage">
          <Doodles />
          <section aria-label="Calculator" className="device">
            <div className="flex justify-between items-center top">
              <button
                className="mode"
                aria-label={"Personality: " + modes[mode]}
                onClick={() => setDialog("Personality")}
              >
                <Brain className={busy ? "hot" : ""} />
                <span>{modes[mode]}</span>
                <ChevronDown />
              </button>
              <div className="stress" title={"Stress " + heat + "%"}>
                <span>Stress</span>
                <div
                  role="meter"
                  aria-label="Stress"
                  aria-valuenow={heat}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  {Array.from({ length: 10 }, (_, i) => (
                    <i
                      key={i}
                      style={{
                        background:
                          i < Math.ceil(heat / 10)
                            ? i < 4
                              ? "#7aba78"
                              : i < 7
                                ? "#edb653"
                                : "#f27056"
                            : undefined,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div
              className={"lcd " + (busy && input === "404" ? "missing" : "")}
            >
              <div className="chat">
                <Face
                  mood={mood}
                  poke={() => {
                    setBlink(true);
                    setTimeout(() => setBlink(false), 330);
                    say("Ow! Those are my seeing pixels.");
                  }}
                />
                <motion.p
                  key={message}
                  initial={{ opacity: 0.9, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  aria-live="polite"
                  className={message.length > 65 ? "long" : ""}
                >
                  {message}
                </motion.p>
              </div>
              <div className="readout">
                {busy ? (
                  <div className="research">
                    <div className="flex justify-between">
                      <span>
                        {heat > 85 ? "Brain overheating…" : "Researching…"}
                      </span>
                      {progress}%
                    </div>
                    <div>
                      <div style={{ width: progress + "%" }} />
                    </div>
                  </div>
                ) : (
                  <>
                    {answer && <div className="expression">{input} =</div>}
                    <output
                      aria-label="Display"
                      tabIndex={0}
                      style={{
                        fontSize:
                          display.length > 16
                            ? "1.32rem"
                            : display.length > 10
                              ? "1.82rem"
                              : display.length > 7
                                ? "2.2rem"
                                : undefined,
                      }}
                    >
                      {display}
                    </output>
                    {answer && (
                      <button
                        className="share"
                        aria-label="Share result"
                        onClick={share}
                      >
                        <Share2 size={17} />
                        Share
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
            <div className="slider">
              {busy ? (
                <button
                  className={"skip " + (dodge ? "dodge" : "")}
                  onPointerEnter={(e) => {
                    if (
                      e.pointerType === "mouse" &&
                      !dodge &&
                      Math.random() < 0.24
                    )
                      setDodge(true);
                  }}
                  onClick={() => finish.current?.()}
                >
                  <FastForward size={16} />
                  Just Give Me the Answer
                </button>
              ) : (
                <>
                  <label htmlFor="level">
                    <Zap size={16} fill="#ffbe55" />
                    Overthinking
                  </label>
                  <input
                    type="range"
                    id="level"
                    min="0"
                    max="1000"
                    step="10"
                    value={level}
                    disabled={normal}
                    aria-valuetext={level + " percent"}
                    style={
                      {
                        "--level": (normal ? 0 : level / 10) + "%",
                      } as React.CSSProperties
                    }
                    onChange={(e) => update({ level: +e.target.value })}
                  />
                  <b>{normal ? "Off" : level + "%"}</b>
                </>
              )}
            </div>
            <div className="keypad">
              {keys.map((k, i) => (
                <motion.button
                  key={k}
                  whileTap={{ scale: 0.96, y: 2 }}
                  transition={{ type: "spring", stiffness: 500, damping: 20 }}
                  aria-label={k === "⌫" ? "Backspace" : k}
                  className={
                    k === "="
                      ? "equals"
                      : k === "AC"
                        ? "clear"
                        : i % 4 === 3
                          ? "operator"
                          : i < 8
                            ? "func"
                            : ""
                  }
                  onClick={() => press(k)}
                >
                  {k === "⌫" ? <Delete size={23} /> : k}
                </motion.button>
              ))}
            </div>
          </section>
          <button
            className="hint"
            onClick={() => setDialog("Keyboard shortcuts")}
          >
            <Keyboard size={17} />
            Keyboard shortcuts
          </button>
        </div>
        {toast && (
          <div className="toast" role="status">
            {toast}
          </div>
        )}
        {dialog && (
          <Panel name={dialog} close={() => setDialog(undefined)}>
            {dialog === "Personality" &&
              modes.map((m, i) => (
                <button
                  key={m}
                  className={"row " + (mode === i ? "selected" : "")}
                  onClick={() => choose(i)}
                >
                  {m}
                  {mode === i && <Check size={18} />}
                </button>
              ))}
            {dialog === "History" &&
              (!history.length ? (
                <p>Nothing to overthink yet. Try 2 + 2.</p>
              ) : (
                <>
                  <p className="mb-3 text-sm">
                    Select a calculation to load it again.
                  </p>
                  {history.map((h, i) => (
                    <button
                      key={i}
                      className="row record"
                      onClick={() => {
                        cancel();
                        setInput(h.expression);
                        setAnswer(undefined);
                        setError(false);
                        say(h.comment);
                        setDialog(undefined);
                      }}
                    >
                      <b>
                        {h.expression} = {h.value}
                      </b>
                      <small>
                        {modes[h.mode]} · {h.comment}
                      </small>
                    </button>
                  ))}
                  <button
                    className="row"
                    onClick={() => update({ history: [] })}
                  >
                    Clear history
                    <Trash2 size={17} />
                  </button>
                </>
              ))}
            {dialog === "Achievements" && (
              <>
                <p className="mb-3">
                  {badges.length} of {awards.length} unlocked
                </p>
                {awards.map((a) => (
                  <div key={a} className="row">
                    {badges.includes(a) ? a : "???"}
                    <Trophy size={18} opacity={badges.includes(a) ? 1 : 0.2} />
                  </div>
                ))}
              </>
            )}
            {dialog === "Share result" && answer && (
              <>
                <img
                  src={image}
                  alt={"Card for " + answer.expression + " = " + answer.value}
                />
                <a
                  className="row selected"
                  href={image}
                  download="overthinking.png"
                >
                  Download PNG
                  <Download size={18} />
                </a>
                <button
                  className="row"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(
                        answer.expression +
                          " = " +
                          answer.value +
                          "\n" +
                          answer.comment +
                          "\n" +
                          location.href,
                      );
                      setCopied(true);
                    } catch {
                      setDialog(undefined);
                      notify(
                        "Clipboard unavailable. Download the card instead.",
                      );
                    }
                  }}
                >
                  {copied ? "Copied!" : "Copy result and link"}
                  <Copy size={18} />
                </button>
              </>
            )}
            {dialog === "Keyboard shortcuts" &&
              [
                ["Calculate", "Enter or ="],
                ["Clear", "Esc"],
                ["Delete last key", "Backspace"],
                ["Multiply / divide", "* or x / ÷ or /"],
                ["Square root", "R"],
                ["Pi", "P"],
                ["Power", "^"],
                ["Paste expression", "Ctrl / ⌘ + V"],
                ["Shortcuts", "?"],
              ].map(([label, key]) => (
                <div className="row" key={label}>
                  {label}
                  <kbd>{key}</kbd>
                </div>
              ))}
          </Panel>
        )}
      </main>
    </MotionConfig>
  );
}
