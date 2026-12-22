// Original drawings for the project cards, 48 x 48 each. Nothing here comes from the games.
// "a" shapes are filled with the main colour, "b" shapes with the lighter tint.
const ICONS = {
  orbs: `<circle class="b" cx="24" cy="24" r="19"/><circle class="a" cx="19" cy="28" r="8"/><circle class="a" cx="32" cy="18" r="5"/><circle class="a" cx="33" cy="33" r="3"/>`,
  leaf: `<path class="b" d="M42 6C18 6 6 18 8 40 30 42 42 30 42 6"/><path class="l" d="M6 43Q18 28 34 15M18 30v-9m0 9h10"/>`,
  lime: `<circle class="a" cx="24" cy="24" r="19"/><circle class="c" cx="24" cy="24" r="15"/><path class="l" d="M24 9v30M9 24h30M13.500 13.500l21 21M34.500 13.500l-21 21"/>`,
  compass: `<circle class="a" cx="24" cy="24" r="20"/><circle class="c" cx="24" cy="24" r="15"/><path class="a" d="M33 15l-5 13-8-8z"/><path class="b" d="M15 33l5-13 8 8z"/>`,
  mushroom: `<path class="b" d="M18 26h12q-2 9 3 16H15q5-7 3-16"/><path class="a" d="M4 28Q6 6 24 6t20 22q-20 6-40 0"/><g class="c"><circle cx="17" cy="16" r="4"/><circle cx="31" cy="14" r="3"/><circle cx="32" cy="24" r="3"/></g>`,
  bricks: `<circle class="b" cx="24" cy="11" r="8"/><path class="a" d="M4 23h18v9H4zM25 23h19v9H25zM4 35h9v9H4zM16 35h17v9H16zM36 35h8v9h-8z"/>`,
  turnip: `<path class="b" d="M24 16Q12 12 13 2q9 2 11 9 2-8 11-9 1 10-11 14"/><path class="a" d="M8 26q0-11 16-11t16 11q0 10-16 19Q8 36 8 26"/><path class="cl" d="M14 25h9m3 7h8"/>`,
  stage: `<path class="b" d="M14 14h20v26H14z"/><path class="a" d="M3 5h42v8q-5 5-10 0-5 5-11 0-6 5-11 0-5 5-10 0zM3 13h9q1 18-9 27zM45 13h-9q-1 18 9 27zM3 41h42v4H3z"/>`,
  pyramid: `<circle class="b" cx="37" cy="12" r="7"/><path class="a" d="M4 42L22 12l18 30z"/><path class="b" d="M22 12l18 30H27z"/>`,
  moon: `<path class="a" d="M28 5a19 19 0 1 0 15 26A17 17 0 0 1 28 5"/><path class="b" d="M37 8l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>`,
  egg: `<path class="a" d="M8 29Q9 4 24 4t16 25q-1 15-16 15T8 29"/><g class="c"><circle cx="19" cy="18" r="4.500"/><circle cx="31" cy="25" r="4"/><circle cx="19" cy="34" r="4"/></g>`,
  candy: `<path class="b" d="M15 24L3 14v20zM33 24l12-10v20z"/><circle class="a" cx="24" cy="24" r="12"/><path class="cl" d="M18 17q8 5 4 15M28 15q6 8 1 17"/>`,
  wrench: `<path class="a" d="M43 13a11 11 0 0 1-15 13L14 41a5 5 0 0 1-7-7l15-14A11 11 0 0 1 35 5l-6 7 1 6 6 1z"/>`,
};
