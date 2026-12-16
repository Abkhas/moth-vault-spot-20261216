// Canvas geometry — 1024x640, two 457px plates in gold frames, hero counter.
export const W = 1024, H = 640;
export const PANEL = { y: 62, size: 457, leftX: 43, rightX: 523 };
export const GOLD = '#d8ba72', GOLD_DIM = '#8a7440', CREAM = '#f2e6c8';
export const INK_BG = '#0a100e', PANEL_BG = '#10201c';
export const panelX = (side) => (side === 0 ? PANEL.leftX : PANEL.rightX);
