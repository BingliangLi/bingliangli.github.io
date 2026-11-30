import { parse, wcagContrast, inGamut, formatHex, toGamut } from 'culori';
import { calcAPCA } from 'apca-w3';

// Editorial Research Monograph — Mathematically Verified OKLCH Primitive Ramps
// Warm Stone Neutrals (hue 78°), Pacific Pine Teal Accent (hue 202°), Forest Emerald Success (hue 155°)
const primitives = {
  // Neutral ramp — warm stone, subtle chroma (0.003–0.010), finer light end, stops short of pure black/white
  'neutral-0':   'oklch(0.994 0.002 78)',
  'neutral-50':  'oklch(0.982 0.004 78)',
  'neutral-100': 'oklch(0.952 0.006 78)',
  'neutral-150': 'oklch(0.918 0.007 78)',
  'neutral-200': 'oklch(0.878 0.008 78)',
  'neutral-300': 'oklch(0.790 0.009 78)',
  'neutral-400': 'oklch(0.635 0.010 78)',
  'neutral-500': 'oklch(0.555 0.010 78)',
  'neutral-600': 'oklch(0.450 0.010 78)',
  'neutral-700': 'oklch(0.355 0.009 78)',
  'neutral-800': 'oklch(0.278 0.008 78)',
  'neutral-850': 'oklch(0.232 0.007 78)',
  'neutral-900': 'oklch(0.185 0.006 78)',
  'neutral-950': 'oklch(0.155 0.005 78)',

  // Accent ramp — Pacific Pine / Deep Editorial Teal (hue 202°), 100% inside sRGB gamut
  'teal-50':  'oklch(0.968 0.014 202)',
  'teal-100': 'oklch(0.928 0.028 202)',
  'teal-200': 'oklch(0.855 0.048 202)',
  'teal-300': 'oklch(0.785 0.068 202)',
  'teal-400': 'oklch(0.720 0.078 202)',
  'teal-500': 'oklch(0.560 0.082 202)',
  'teal-600': 'oklch(0.455 0.072 202)',
  'teal-700': 'oklch(0.390 0.062 202)',
  'teal-800': 'oklch(0.305 0.048 202)',
  'teal-900': 'oklch(0.245 0.034 202)',
  'teal-950': 'oklch(0.205 0.026 202)',

  // Status: Success — Forest Emerald (hue 155°, 47° away from accent), 100% inside sRGB
  'green-50':  'oklch(0.962 0.018 155)',
  'green-200': 'oklch(0.840 0.055 155)',
  'green-300': 'oklch(0.790 0.095 155)',
  'green-700': 'oklch(0.425 0.092 155)',
  'green-800': 'oklch(0.380 0.064 155)',
  'green-900': 'oklch(0.235 0.040 155)',
};

const lightSemantics = {
  'bg-page':             primitives['neutral-50'],
  'bg-surface':          primitives['neutral-0'],
  'bg-raised':           primitives['neutral-0'],
  'bg-sunken':           primitives['neutral-100'],
  'bg-hover':            primitives['neutral-150'],
  'text-primary':        primitives['neutral-950'],
  'text-secondary':      primitives['neutral-600'],
  'text-on-accent':      primitives['neutral-50'],
  'border-subtle':       primitives['neutral-200'],
  'border-default':      primitives['neutral-300'],
  'border-strong':       primitives['neutral-400'],
  'border-focus':        primitives['teal-600'],
  'accent-subtle':       primitives['teal-50'],
  'accent-border':       primitives['teal-200'],
  'accent-solid':        primitives['teal-600'],
  'accent-solid-hover':  primitives['teal-700'],
  'accent-text':         primitives['teal-700'],
  'success-subtle':      primitives['green-50'],
  'success-border':      primitives['green-200'],
  'success-text':        primitives['green-700'],
};

const darkSemantics = {
  'bg-page':             primitives['neutral-900'],
  'bg-surface':          primitives['neutral-850'],
  'bg-raised':           primitives['neutral-800'],
  'bg-sunken':           primitives['neutral-950'],
  'bg-hover':            'oklch(0.312 0.008 78)',
  'text-primary':        primitives['neutral-50'],
  'text-secondary':      'oklch(0.795 0.008 78)',
  'text-on-accent':      primitives['neutral-950'],
  'border-subtle':       'oklch(0.300 0.007 78)',
  'border-default':      'oklch(0.385 0.008 78)',
  'border-strong':       primitives['neutral-400'],
  'border-focus':        primitives['teal-300'],
  'accent-subtle':       primitives['teal-950'],
  'accent-border':       primitives['teal-800'],
  'accent-solid':        primitives['teal-300'],
  'accent-solid-hover':  'oklch(0.840 0.062 202)',
  'accent-text':         primitives['teal-300'],
  'success-subtle':      primitives['green-900'],
  'success-border':      primitives['green-800'],
  'success-text':        primitives['green-300'],
};

const isSrgb = inGamut('rgb');
let failures = 0;

console.log('=== GAMUT CHECK (sRGB) ===');
for (const [name, value] of Object.entries(primitives)) {
  const c = parse(value);
  const ok = isSrgb(c);
  if (!ok) {
    failures++;
    console.log(`FAIL gamut: ${name} = ${value} (clamped hex: ${formatHex(toGamut('rgb')(c))})`);
  }
}
if (failures === 0) console.log('All primitive steps fit cleanly inside sRGB gamut.\n');

const pairs = [
  ['text-primary', 'bg-page', 4.5, 75, 'Body text on page'],
  ['text-primary', 'bg-surface', 4.5, 75, 'Body text on card surface'],
  ['text-primary', 'bg-sunken', 4.5, 75, 'Body text on sunken well'],
  ['text-secondary', 'bg-page', 4.5, 60, 'Secondary text on page'],
  ['text-secondary', 'bg-surface', 4.5, 60, 'Secondary text on card'],
  ['text-secondary', 'bg-sunken', 4.5, 60, 'Secondary text on sunken well'],
  ['accent-text', 'bg-page', 4.5, 60, 'Accent link on page'],
  ['accent-text', 'bg-surface', 4.5, 60, 'Accent link on card'],
  ['accent-text', 'accent-subtle', 4.5, 60, 'Accent label on accent pill'],
  ['text-on-accent', 'accent-solid', 4.5, 60, 'Primary button text on accent fill'],
  ['text-on-accent', 'accent-solid-hover', 4.5, 60, 'Primary button text on accent hover'],
  ['border-focus', 'bg-page', 3.0, 30, 'Focus ring on page'],
  ['border-focus', 'bg-surface', 3.0, 30, 'Focus ring on card'],
  ['border-strong', 'bg-page', 3.0, 30, 'Control boundary on page'],
  ['success-text', 'success-subtle', 4.5, 60, 'Success text on success pill'],
];

function checkTheme(themeName, tokens) {
  console.log(`=== ${themeName.toUpperCase()} MODE CONTRAST ===`);
  for (const [fgKey, bgKey, minWcag, minApca, desc] of pairs) {
    const fgHex = formatHex(parse(tokens[fgKey]));
    const bgHex = formatHex(parse(tokens[bgKey]));
    const wcag = wcagContrast(fgHex, bgHex);
    const apca = Math.abs(calcAPCA(fgHex, bgHex));
    const pass = wcag >= minWcag && apca >= minApca;
    if (!pass) failures++;
    const status = pass ? 'PASS' : 'FAIL';
    console.log(
      `${status} | ${desc.padEnd(36)} | WCAG ${wcag.toFixed(2)}:1 (≥${minWcag}) | APCA Lc ${apca.toFixed(1)} (≥${minApca}) | ${fgHex} on ${bgHex}`
    );
  }
  console.log('');
}

checkTheme('light', lightSemantics);
checkTheme('dark', darkSemantics);

if (failures > 0) {
  console.error(`TOTAL FAILURES: ${failures}`);
  process.exit(1);
}
console.log('ALL GAMUT, WCAG 2.2 AA, AND APCA CHECKS PASSED!');
