/**
 * render(t): writes moment t (seconds, any value; wrapped to the 14-s loop) onto the layers. A pure function of t:
 * every style it ever sets it sets on every call, so any frame can be drawn on its own, in any order.
 */
import { GAZE_CHARS, TEXT } from "../content";
import { bitmap, drawLED, free, type Expr } from "./led";
import { L, TAU, cl, sm } from "./math";
import { DUR, ERR, EX, EYE_AT, cursorAt, headMotion, nEmail, nPassword, pressedAt } from "./timeline";

export type Parts = {
  cursor: HTMLElement;
  cursorArrow: SVGSVGElement;
  pip: HTMLElement;
  antenna: HTMLElement;
  glow: HTMLElement;
  halo: HTMLElement;
  earLights: HTMLElement[];
  led: CanvasRenderingContext2D;
  ledGlow: CanvasRenderingContext2D;
  hands: [HTMLElement, HTMLElement];
  emailField: HTMLElement;
  passwordField: HTMLElement;
  /** Scripted-demo-only parts (non-React field text/carets); optional because the live form drives its own inputs */
  emailValue?: HTMLElement;
  passwordValue?: HTMLElement;
  emailCaret?: HTMLElement;
  passwordCaret?: HTMLElement;
  error: HTMLElement;
  button: HTMLElement;
  labels: [HTMLElement, HTMLElement, HTMLElement];
  spinner: HTMLElement;
  /** The CSS Module class of a focused field */
  focused: string;
  /** When true, React owns the form fields/button and render() skips writing them */
  reactForm: boolean;
  /** The native inputs (reactForm mode): Pip's eyes track their live caret position */
  emailInput?: HTMLInputElement;
  passwordInput?: HTMLInputElement;
  /** Live pointer position in scene px, and when it last moved in seconds (reactForm mode only) */
  pointerPos: { x: number; y: number; lastMoveAt: number };
  /** When true, Pip watches the focused field instead of the raw pointer */
  focusRef: { current: "email" | "password" | null };
  /** Live form: true while credentials are rejected; holds the cross eyes and the red antenna light */
  errorRef?: { current: boolean };
  /** The typing signal - timestamps of recent keystrokes (seconds, newest last); summed into a smooth wobble */
  typingRef?: { current: number[] };
  /** The scene element: turns the button's on-screen rect into scene px (reactForm mode only) */
  scene: HTMLElement;
};

/** reactForm: seconds after the last pointer move before Pip is "idle" and the default scripted loop takes over */
const IDLE_AFTER = 3;
/** reactForm active mode: a blink every BLINK_PERIOD s, closed for BLINK_CLOSE s */
const BLINK_PERIOD = 4.2;
const BLINK_CLOSE = 0.36;
/** reactForm active mode: how hard Pip looks at the pointer — max eye shift in dots, and the scene-px
    distance at which the shift / head tilt reach full strength */
const GAZE_MAX = 3;
const GAZE_RAMP = 140;
const TILT_MAX = 8;
const TILT_RAMP = 350;

/** The red state of the antenna ball, its halo and the ear lights (the green ones are in the stylesheet) */
export const RED = {
  glow: "radial-gradient(circle at 36% 32%,#fff1ef 0 16%,#ff7a6e 52%,#e5484d 100%)",
  halo: "radial-gradient(circle,rgba(255,110,100,.55),rgba(255,110,100,0) 70%)",
  ear: "#ff6b61",
  earGreen: "#8ff0c2",
};
const ERR_BORDER = (er: number) => `rgba(229,72,77,${0.35 + 0.65 * er})`;
const ERR_FILL = (er: number) => `rgba(255,240,239,${er})`;
const BTN = { rest: "#151515", hover: "#2b2b2b" };

export function createRender(p: Parts) {
  const E1 = TEXT.e1,
    E2 = TEXT.e2,
    EMAIL = E1 + E2;
  /** Offscreen context for measuring how wide the typed text is, so the gaze can aim at the live caret */
  const mCtx = document.createElement("canvas").getContext("2d");
  /** Scene-px position of the input's caret: after the padding, then the width of the typed text (dots when masked) */
  const caretAt = (input: HTMLInputElement, sr: DOMRect, k: number): [number, number] | null => {
    const fr = input.getBoundingClientRect(),
      cs = getComputedStyle(input),
      sel = input.selectionStart ?? input.value.length,
      shown = input.type === "password" ? "•".repeat(sel) : input.value.slice(0, sel);
    mCtx && (mCtx.font = cs.fontSize + " " + cs.fontFamily);
    const w = mCtx ? mCtx.measureText(shown).width : shown.length * 9.5;
    return [(fr.left - sr.left) / k + parseFloat(cs.paddingLeft) + w, (fr.top - sr.top) / k + fr.height / (2 * k)];
  };
  /** The expression last shown in active mode, so every live switch cross-fades from the state really on screen */
  let lastActive: Expr = "idle";
  /** Is the pointer over the Sign in button, in scene px */
  const overButton = (mx: number, my: number) => {
    const br = p.button.getBoundingClientRect(),
      sr = p.scene.getBoundingClientRect(),
      k = sr.width / 1080,
      bx = (br.left - sr.left) / k,
      by = (br.top - sr.top) / k;
    return mx > bx && mx < bx + br.width / k && my > by && my < by + br.height / k;
  };
  return function render(t: number) {
    try {
      t = ((t % DUR) + DUR) % DUR;
    // cursor position: live pointer in reactForm mode, else scripted loop
    const [mx, my] = p.reactForm ? [p.pointerPos.x, p.pointerPos.y] : cursorAt(t);
    p.cursor.style.transform = `translate(${mx}px,${my}px)`;
    p.cursorArrow.style.transform = `scale(${p.reactForm ? 1 : pressedAt(t) ? 0.86 : 1})`;

    // reactForm: while the pointer has moved within the last IDLE_AFTER seconds, Pip reacts to it — the eyes
    // follow it, star eyes over Sign in, a blink now and then, a gentle bob; the moment it goes idle, the
    // default scripted loop takes over (peek, read, cross, heart, sleepy)
    const nNow = performance.now() / 1000;
    const active = p.reactForm && nNow - p.pointerPos.lastMoveAt < IDLE_AFTER;
    const focus = p.focusRef && p.focusRef.current ? p.focusRef.current : null;
    const M = headMotion(t);

    // Determine the aimed gaze: when a field is focused, aim toward its caret / last-letter position;
    // otherwise fall back to the raw pointer.
    let ax = mx, ay = my; // default: aim at pointer
    if (p.reactForm && p.focusRef && p.focusRef.current) {
      // aim at the focused input's live caret — Pip watches the last typed character (or wherever the caret is clicked to)
      const input = p.focusRef.current === "email" ? p.emailInput : p.passwordInput;
      if (input) {
        const pos = caretAt(input, p.scene.getBoundingClientRect(), p.scene.getBoundingClientRect().width / 1080);
        if (pos) [ax, ay] = pos;
      }
    }
    const dx = ax - EYE_AT.x,
      dy = ay - EYE_AT.y,
      d = Math.hypot(dx, dy);

    // the gaze, in dots: toward the caret when email is focused,
    // toward the pointer while active, else scripted wandering
    let gx: number, gy: number;
    const nE = nEmail(t, E1.length, E2.length);
    if (focus === "email") {
      // gaze toward the caret, clamped so the heart stays on the 19×14 LED matrix
      const tx = (ax - EYE_AT.x) / Math.max(d, 1);
      gx = Math.max(-2, Math.min(2, Math.round(tx * GAZE_MAX)));
      gy = Math.round((dy / Math.max(d, 1)) * Math.min(1, d / GAZE_RAMP) * GAZE_MAX);
    } else if (focus === "password") {
      // gaze at the password caret, no heart
      gx = (dx / Math.max(d, 1)) * Math.min(1, d / GAZE_RAMP) * GAZE_MAX;
      gy = (dy / Math.max(d, 1)) * Math.min(1, d / GAZE_RAMP) * GAZE_MAX;
    } else if (active) {
      gx = (dx / Math.max(d, 1)) * Math.min(1, d / GAZE_RAMP) * GAZE_MAX;
      gy = (dy / Math.max(d, 1)) * Math.min(1, d / GAZE_RAMP) * GAZE_MAX;
    } else if ((t > 2.45 && t < 3.9) || (t > 5.75 && t < 6.2)) {
      gx = -2 + (nE / GAZE_CHARS) * 3.4;
      gy = 2;
    } else if (t > 4.3 && t < 5.6) {
      gx = -1.5;
      gy = 2;
    } else {
      gx = (dx / Math.max(d, 1)) * Math.min(1, d / 200) * 2.4;
      gy = (dy / Math.max(d, 1)) * Math.min(1, d / 200) * 2.4;
    }

    // the face: cross-fade from the previous expression to the current one
    let ia = 0;
    for (let i = 0; i < EX.length; i++) if (t >= EX[i][0]) ia = i;
    let pv = EX[(ia + EX.length - 1) % EX.length][1],
      cu = EX[ia][1],
      since = t - EX[ia][0];
    if (active) {
      const ph = nNow % BLINK_PERIOD;
      pv = lastActive;
      if (overButton(mx, my)) {
        cu = "star";
        since = 0.34;
      } else if (ph < BLINK_CLOSE) {
        cu = "blink";
        since = ph;
      } else {
        cu = "idle";
        since = ph - BLINK_CLOSE;
      }
      lastActive = cu;
    }
    // typing hearts: when the user focuses the email field, Pip's eyes become hearts
    if (p.reactForm && focus === "email") {
      cu = "heart";
      since = 0.34;
    }
    // live form: wrong credentials hold the cross eyes and the red antenna until the next attempt
    if (p.reactForm && p.errorRef?.current) {
      pv = lastActive;
      cu = "cross";
      since = 0.34;
      lastActive = cu;
    }
    const R = (n: Expr): [number, number] => (free(n) ? [Math.round(gx), Math.round(gy)] : [0, 0]);
    const A = bitmap(pv, ...R(pv), t);
    let B = bitmap(cu, ...R(cu), t);
    // the peek: the left eye looks out (idle, shifted down-left) while the right stays shy
    const pk = active ? 0 : sm(cl((t - 7.8) / 0.14)) * (1 - sm(cl((t - 8.12) / 0.14)));
    if (pk > 0) {
      const P = bitmap("idle", -1, 2, t, [1, 0]),
        S = bitmap("shy", 0, 0, t, [0, 1]);
      const M2 = P.map((v, i) => Math.max(v, S[i]));
      B = B.map((v, i) => L(v, M2[i], pk));
    }
    drawLED(p.led, p.ledGlow, A, B, cu == "blink" || pv == "blink" ? cl(since / 0.08) * 1.5 : cl(since / 0.34));

    // body & antenna: the body gently leans toward the aimed gaze while active or focused, with a typing vobble on
    // recent keystrokes; else the scripted sway, with the antenna lagging behind (from the motion 0.07 s ago).
    let pipTx = 0, pipRot = 0;
    if (active || focus === "email") {
      const tx = 2 * Math.sin((nNow * TAU) / 2),
        rot = Math.max(-1, Math.min(1, (ax - EYE_AT.x) / TILT_RAMP)) * TILT_MAX;
      pipTx = tx;
      pipRot = rot;
      // typing vibrate: every recent keystroke adds a decaying damped sine; overlapping keys sum into a
      // continuous wobble that settles smoothly when typing stops — no hard stop, no re-trigger snap
      const keys = p.typingRef?.current;
      if (keys && keys.length) {
        for (let i = keys.length - 1; i >= 0; i--) {
          const sk = nNow - keys[i];
          if (sk > 0.5) break;
          if (sk < 0) continue;
          pipTx += 1.3 * Math.exp(-sk / 0.09) * Math.sin(TAU * sk / 0.2);
        }
      }
    } else {
      pipTx = M.ty;
      pipRot = M.rot;
    }
    p.pip.style.transform = `translateY(${pipTx}px) rotate(${pipRot}deg)`;
    p.antenna.style.transform = `rotate(${-pipRot * 1.4}deg)`;

    // antenna ball, halo and ear lights: green over the button while active; the scripted green welcome and
    // red error moments when idle
    const er = p.errorRef?.current ? 1 : active ? 0 : ERR(t);
    const glow = active ? (overButton(mx, my) ? 1 : 0) : t > 9.55 && t < 12.2 ? sm(cl((t - 9.55) / 0.25)) * (1 - sm(cl((t - 11.8) / 0.4))) : 0;
    const pulse = t > 10.25 && t < 11.1 ? 0.6 + 0.4 * Math.sin((t - 10.25) * TAU * 2.4) : 1;
    p.glow.style.opacity = String(Math.max(glow * pulse, er));
    p.halo.style.opacity = String(Math.max(glow * pulse, er) * 0.9);
    const red = er > 0.01;
    p.glow.style.background = red ? RED.glow : "";
    p.halo.style.background = red ? RED.halo : "";
    p.earLights.forEach((b) => {
      b.style.opacity = String(Math.max(glow * pulse, er));
      b.style.background = red ? RED.ear : RED.earGreen;
    });

    // hands: rest on card edge, or cover screen when password field focused
    // In react mode: immediately cover when password is focused, with smooth CSS transition.
    // In non-react (scripted) mode: keep the original timed behavior.
    const cover = p.reactForm ? (p.focusRef.current === "password") : (t > 6.95 && t < 8.85);
    const c = cover ? 1 : 0;
    const REST_L = [648, 420], REST_R = [792, 420];
    const COVER_L = [684, 352], COVER_R = [748, 352];
    // right hand lifts slightly for peek
    const peek = cover && p.reactForm && p.pointerPos.x > 600 ? 0.55 : 0;
    p.hands.forEach((h, i) => {
      if (!(h instanceof HTMLElement)) return;
      const rest = i === 0 ? REST_L : REST_R;
      const coverPos = i === 0 ? COVER_L : COVER_R;
      const k = i === 1 ? c * (1 - peek) : c;
      const x = rest[0] + (coverPos[0] - rest[0]) * k;
      const y = rest[1] + (coverPos[1] - rest[1]) * k;
      const rot = (i === 0 ? 14 : -14) * k;
      const scale = 1 + 0.35 * k;
      h.style.transform = `translate(${x}px,${y}px) rotate(${rot}deg) scale(${scale})`;
    });

    // expose current face and hands state for testing/inspection
    p.pip.setAttribute("data-face", cu);
    p.pip.setAttribute("data-hands", c > 0 ? "cover" : "rest");
    p.pip.setAttribute("data-gaze", `${Math.round(gx)},${Math.round(gy)}`);

    // fields: focus, the error's red and shake, the hint
    if (!p.reactForm) {
      const fe = (t > 2.3 && t < 4.25) || (t > 5.6 && t < 6.9),
        fp = (t > 4.25 && t < 5.6) || (t > 6.9 && t < 10.2);
      p.emailField.classList.toggle(p.focused, fe && er < 0.5);
      p.passwordField.classList.toggle(p.focused, fp);
      const fEl = p.emailField;
      fEl.style.borderColor = er > 0.01 ? ERR_BORDER(er) : "";
      fEl.style.background = er > 0.01 ? ERR_FILL(er) : "";
      const sh = t > 4.3 && t < 4.9 ? 7 * Math.sin((t - 4.3) * TAU * 6) * Math.exp(-5 * (t - 4.3)) : 0;
      fEl.style.transform = `translateX(${sh}px)`;
      p.error.style.opacity = String(er);
      p.error.style.transform = `translateY((1 - er) * 6px)`;
      p.error.style.filter = er < 0.99 ? `blur((1 - er) * 4px)` : "none";

      // the typed values fade out at 13.2 – 13.6 and clear (scripted demo only; the live form owns its inputs)
      if (p.emailValue && p.passwordValue && p.emailCaret && p.passwordCaret) {
        const fade = t > 13.2 ? 1 - sm(cl((t - 13.2) / 0.4)) : 1,
          clear = t > 13.6;
        p.emailValue.textContent = clear ? "" : EMAIL.slice(0, nE);
        p.emailValue.style.opacity = String(fade);
        p.passwordValue.textContent = clear ? "" : "•".repeat(nPassword(t));
        p.passwordValue.style.opacity = String(fade);
        const blinkC = Math.floor(t * 2.5) % 2 == 0;
        p.emailCaret.style.opacity = fe && blinkC ? "1" : "0";
        p.passwordCaret.style.opacity = fp && blinkC ? "1" : "0";
      }
    }

    // the button: Sign in → Checking → Welcome back, {name}
    if (!p.reactForm) {
      const k1 = sm(cl((t - 10.25) / 0.25)) * (1 - sm(cl((t - 11.05) / 0.2)));
      const k2 = t > 11 && t < 13.6 ? sm(cl((t - 11.1) / 0.3)) * (1 - sm(cl((t - 13.15) / 0.35))) : 0;
      const hov = t > 9.55 && t < 10.3;
      p.button.style.background = hov ? BTN.hover : BTN.rest;
      p.button.style.transform = `scale(${pressedAt(t) && t > 10 ? 0.97 : 1})`;
      const st = (el: HTMLElement, v: number) => {
        el.style.opacity = String(v);
        el.style.transform = `translateY((1 - v) * 22px)`;
        el.style.filter = v < 0.99 ? `blur((1 - v) * 6px)` : "none";
      };
      st(p.labels[0], 1 - Math.max(k1, k2));
      st(p.labels[1], k1);
      st(p.labels[2], k2);
    }
    p.spinner.style.transform = `rotate(${t * 720}deg)`;
    } catch { }
  };
}