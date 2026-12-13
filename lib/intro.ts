/**
 * Whether the page entrance (name rising, stone dropping) already played in this visit.
 * Module state survives client-side navigations such as switching language, so the
 * entrance plays once per visit and a language switch shows the new copy straight away.
 */
export const intro = { played: false }
