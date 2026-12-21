import { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { TEXT } from "../../content";
import { createEngine } from "../../lib/engine";
import { SCREEN } from "../../lib/led";
import s from "./PipLogin.module.css";

/** The arrow cursor (drawn in a 30 px box from a 256 viewBox), black with a white rim */
const ARROW =
  "M220.49,207.8,207.8,220.49a12,12,0,0,1-17,0l-56.57-56.57L115,214.08l-.13.33A15.84,15.84,0,0,1,100.26,224l-.78,0a15.82,15.82,0,0,1-14.41-11L32.8,52.92A15.95,15.95,0,0,1,52.92,32.8L213,85.07a16,16,0,0,1,1.41,29.8l-.33.13-50.16,19.27,56.57,56.56A12,12,0,0,1,220.49,207.8Z";

/** Clean standard eye icons (Lucide-style) */
const EYE_OPEN = "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0z";
const EYE_CLOSED = "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24m10.61 10.61a3 3 0 1 0-4.24 4.24";

/** Pip login: a sign-in card with a little robot peeking over it, on a 1080² stage */
export function PipLogin() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const stage = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [focused, setFocused] = useState<"email" | "password" | null>(null);

  /** Scene-px pointer position and when it last moved; -Infinity means "never", so the scripted loop plays until the first move */
  const pointerPos = useRef({ x: 740, y: 380, lastMoveAt: -Infinity });

  /** Live focus, shared with the engine (built once, reads .current each frame) */
  const focusRef = useRef<"email" | "password" | null>(null);
  focusRef.current = focused;

  /** Live wrong-credentials flag, read by the engine each frame: red antenna and cross eyes until the next attempt */
  const errorRef = useRef(false);
  /** Auto-clear timer: the red signal shows for 3 s, then Pip returns to the default dotted eyes */
  const errorTimer = useRef(0);

  const formRefs = useRef<{
    emailValue: HTMLElement;
    passwordValue: HTMLElement;
    emailCaret: HTMLElement;
    passwordCaret: HTMLElement;
    emailField: HTMLElement;
    passwordField: HTMLElement;
    error: HTMLElement;
    button: HTMLElement;
    focused: string;
  } | null>(null);

  const userName = (email.split("@")[0] || "").trim();
  const welcomeText = userName ? `Welcome back, ${userName}` : "Welcome back";

  /** Sync React state into the DOM spans the animation loop no longer touches */
  const sync = useCallback(() => {
    if (!formRefs.current) return;
    const { emailValue, passwordValue, emailField, passwordField, emailCaret, passwordCaret, error: errEl, button } =
      formRefs.current;
    emailValue.textContent = email;
    passwordValue.textContent = showPassword ? password : "•".repeat(password.length);
    const f = focused;
    emailField.classList.toggle(s.focused, f === "email");
    passwordField.classList.toggle(s.focused, f === "password");
    emailCaret.classList.toggle(s.caretOn, f === "email");
    passwordCaret.classList.toggle(s.caretOn, f === "password");
    const err = error.length > 0;
    errEl.style.opacity = err ? "1" : "0";
    errEl.style.transform = err ? "translateY(0)" : "translateY(6px)";
    errEl.style.filter = err ? "none" : "blur(4px)";
    button.textContent = submitting ? "Checking" : "Sign in";
  }, [email, password, showPassword, error, submitting, focused, s.focused, s.caretOn]);

  useEffect(sync, [sync]);

  /** Latest sync, so the stable onKey handler can flush the DOM without re-triggering the setup effect */
  const syncRef = useRef(sync);
  syncRef.current = sync;

  const handleSignIn = async (ev: Event) => {
    ev.preventDefault();
    setError("");
    errorRef.current = false;
    window.clearTimeout(errorTimer.current);
    if (!email || !password) {
      setError("Enter your email and password");
      return;
    }
    setSubmitting(true);
    sync();
    try {
      await signIn(email, password);
      if (formRefs.current) formRefs.current.button.textContent = welcomeText;
      navigate("/admin");
    } catch {
      setSubmitting(false);
      errorRef.current = true;
      window.clearTimeout(errorTimer.current);
      errorTimer.current = window.setTimeout(() => {
        errorRef.current = false;
        setError("");
      }, 3000);
      setError("Invalid email or password");
      sync();
    }
  };

  /** Kill the pending signal timer on unmount */
  useEffect(() => () => window.clearTimeout(errorTimer.current), []);

  useEffect(() => {
    const root = stage.current;
    const scene = sceneRef.current;
    if (!root || !scene) return;
    const part = <T extends Element = HTMLElement>(name: string) => root.querySelector<T>(`[data-part="${name}"]`)!;
    const partsAll = (name: string) => [...root.querySelectorAll<HTMLElement>(`[data-part="${name}"]`)];
    const led = part<HTMLCanvasElement>("led").getContext("2d"),
      ledGlow = part<HTMLCanvasElement>("ledGlow").getContext("2d");
    if (!led || !ledGlow) return;
    const [handL, handR] = partsAll("hand");
    const [b1, b2, b3] = partsAll("label");
    formRefs.current = {
      emailValue: part("emailValue"),
      passwordValue: part("passwordValue"),
      emailCaret: part("emailCaret"),
      passwordCaret: part("passwordCaret"),
      emailField: part("emailField"),
      passwordField: part("passwordField"),
      error: part("error"),
      button: part("button"),
      focused: s.focused,
    };
    const { dispose } = createEngine(
      root,
      scene,
      {
        cursor: part("cursor"),
        cursorArrow: part<SVGSVGElement>("arrow"),
        pip: part("pip"),
        antenna: part("antenna"),
        glow: part("glow"),
        halo: part("halo"),
        earLights: partsAll("earLight"),
        led,
        ledGlow,
        hands: [handL, handR],
        emailField: part("emailField"),
        passwordField: part("passwordField"),
        emailValue: part("emailValue"),
        passwordValue: part("passwordValue"),
        emailCaret: part("emailCaret"),
        passwordCaret: part("passwordCaret"),
        error: part("error"),
        button: part("button"),
        labels: [b1, b2, b3],
        spinner: part("spinner"),
        focusRef,
        reactForm: true,
        pointerPos: pointerPos.current,
        errorRef,
        scene,
        focused: s.focused,
      },
      { rec: false, reduced: false, reactForm: true }
    );

    /** Track the native pointer into scene px so the custom cursor follows the mouse */
    const handleMove = (e: PointerEvent) => {
      const r = scene.getBoundingClientRect(),
        k = r.width / 1080,
        pos = pointerPos.current;
      pos.x = (e.clientX - r.left) / k;
      pos.y = (e.clientY - r.top) / k;
      pos.lastMoveAt = performance.now() / 1000;
    };
    const handlePointer = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest(`[data-part="emailField"]`)) setFocused("email");
      else if (target.closest(`[data-part="passwordField"]`)) setFocused("password");
      else setFocused(null);
    };
    const handleEye = (e: PointerEvent) => {
      e.stopPropagation();
      e.preventDefault();
      setShowPassword((prev) => !prev);
      setFocused("password");
    };
    const eye = root.querySelector(`[data-part="eyeToggle"]`);
    eye?.addEventListener("pointerdown", handleEye as unknown as EventListener);
    root.addEventListener("pointerdown", handlePointer as unknown as EventListener);
    addEventListener("pointermove", handleMove as unknown as EventListener);
    syncRef.current();
    return () => {
      dispose();
      eye?.removeEventListener("pointerdown", handleEye as unknown as EventListener);
      root.removeEventListener("pointerdown", handlePointer as unknown as EventListener);
      removeEventListener("pointermove", handleMove as unknown as EventListener);
    };
  }, [syncRef, s.focused]);

  const hand = (
    <div className={s.hand} data-part="hand">
      <div className={s.palm} />
      <div className={s.finger} style={{ left: 16 }} />
      <div className={s.finger} style={{ left: 24 }} />
      <div className={s.finger} style={{ left: 32 }} />
    </div>
  );

  return (
    <div className={s.page}>
      <aside className={s.pitch}>
        <span className={s.pitchCap}>Kallazhagar Technologies</span>
        <h2 className={s.pitchTitle}>Ideas into powerful <span className={s.pitchTitleAccent}>digital products.</span></h2>
        <p className={s.pitchText}>
          A digital engineering company transforming business ideas into powerful digital products and
          intelligent business solutions.
        </p>
        <nav className={s.pitchLinks}>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Work</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <Link to="/" className={s.pitchBack}>
          Back to site
        </Link>
      </aside>
      {/* Standalone exit for viewports where the pitch panel is hidden (phones/tablets) */}
      <Link to="/" className={s.backSite}>
        ← Back to site
      </Link>
    <div className={s.stage} ref={stage} role="img" aria-label={TEXT.scene}>
      <div className={s.scene} data-part="scene" ref={sceneRef}>
        <div className={s.pip} data-part="pip">
          <div className={`${s.ear} ${s.earLeft}`}>
            <i className={s.earSlot} />
            <b className={s.earLight} data-part="earLight" />
          </div>
          <div className={`${s.ear} ${s.earRight}`}>
            <i className={s.earSlot} />
            <b className={s.earLight} data-part="earLight" />
          </div>
          <div className={s.antenna} data-part="antenna">
            <div className={s.stem} />
            <div className={s.halo} data-part="halo" />
            <div className={s.ball} />
            <div className={s.glow} data-part="glow" />
          </div>
          <div className={s.head}>
            <div className={s.spec} />
            <div className={s.bezel} />
            <div className={s.screen}>
              <canvas className={s.ledGlow} data-part="ledGlow" width={SCREEN.w * SCREEN.dpr} height={SCREEN.h * SCREEN.dpr} />
              <canvas className={s.led} data-part="led" width={SCREEN.w * SCREEN.dpr} height={SCREEN.h * SCREEN.dpr} />
              <div className={s.glass} />
              <div className={s.arc} />
            </div>
          </div>
        </div>

        <div className={s.card}>
          <div className={s.cap}>{TEXT.cap}</div>
          <h1 className={s.title}>{TEXT.title}</h1>
          <div
            className={`${s.field} ${s.fieldEmail}`}
            data-part="emailField"
          >
            <input
              className={s.nativeInput}
              type="email"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              aria-label={TEXT.email}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                pointerPos.current.lastMoveAt = performance.now() / 1000;
              }}
              onFocus={() => setFocused("email")}
              onBlur={() => setFocused(null)}
            />
            <span className={s.label}>{TEXT.email}</span>
            <span className={s.value} data-part="emailValue" />
            <span className={s.caret} data-part="emailCaret" />
            <span className={s.error} data-part="error">{error || TEXT.error}</span>
          </div>
          <div
            className={`${s.field} ${s.fieldPassword}`}
            data-part="passwordField"
          >
            <input
              className={s.nativeInput}
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              autoCapitalize="none"
              spellCheck={false}
              aria-label={TEXT.password}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                pointerPos.current.lastMoveAt = performance.now() / 1000;
              }}
              onFocus={() => setFocused("password")}
              onBlur={() => setFocused(null)}
            />
            <span className={s.label}>{TEXT.password}</span>
            <span className={s.value} data-part="passwordValue" />
            <span className={s.caret} data-part="passwordCaret" />
            <span className={s.error} data-part="error">{error || TEXT.error}</span>
            <button
              type="button"
              className={s.eyeToggle}
              data-part="eyeToggle"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={EYE_CLOSED} />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={EYE_OPEN} />
                </svg>
              )}
            </button>
          </div>
          <div className={s.button} data-part="button" onPointerDown={(e) => void handleSignIn(e as unknown as Event)}>
            <span className={s.buttonLabel} data-part="label">
              {submitting ? "Checking" : "Sign in"}
            </span>
            <span className={s.spinner} data-part="spinner" />
          </div>
        </div>

        {hand}
        {hand}

        <div className={s.cursor} data-part="cursor">
          <svg data-part="arrow" width="30" height="30" viewBox="0 0 256 256" fill="currentColor">
            <path fill="#151515" stroke="#fff" strokeWidth="14" paintOrder="stroke" d={ARROW} />
          </svg>
        </div>
      </div>
    </div>
    </div>
  );
}