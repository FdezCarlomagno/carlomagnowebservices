/**
 * Shared, mutable scene state. GSAP (scroll) and pointer handlers write here,
 * the R3F frame loop reads it. Never put this in React state: it changes every frame.
 */
export const rig = {
  /** 0 = resting in the hero, 1 = lifted out of view */
  lift: 0,
  /** Whether the stone uses the contact-section framing instead of the hero framing */
  inContact: false,
  /** 0 = still out of view, 1 = settled in the contact section */
  contact: 0,
  /** Drop-in offset on first load, in world units */
  drop: 0,
  /** Angular kick to add to the rocking motion on the next frame */
  kick: 0,
  /** Pointer in normalized device coords (-1..1) */
  pointerX: 0,
  pointerY: 0,
  /** performance.now() of the last pointer move or tap, so the grass knows when to part */
  pointerAt: 0,
  /** Horizontal pointer velocity, decays every frame */
  pointerVX: 0,
  /** The stone already dropped onto the hill in this visit (survives language switches) */
  landed: false,
  /** Phone tilt from the gyroscope, -1 (left) to 1 (right); 0 where there is none */
  tilt: 0,
  /** performance.now() of the last touch on the screen, for haptic feedback */
  touchAt: 0,
  /** How far the scene got: 0.5 canvas created, 0.8 stone rendered, 1 grass rendered */
  loaded: 0,
  /** The preloader has lifted and the page is visible */
  revealed: false,
  /** Whether the canvas should render at all */
  visible: true,
  reducedMotion: false,
}
