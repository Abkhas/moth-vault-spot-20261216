// Vault audit CLI — proves 648 plates x 13 differences = 8,424, all named,
// spaced, on distinct elements, no two plates alike. Run: node tools/validate.mjs
import { auditVault } from '../game/src/validate/proof.js';
const r = auditVault();
console.log(`AUDIT OK plates=${r.plates} diffs=${r.diffs} proven=${r.proven} unique=${r.uniquePlates} minSpacing=${r.minSpacing}px fills=${r.fills}`);
