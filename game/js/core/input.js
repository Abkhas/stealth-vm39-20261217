// Keyboard state: arrows/WASD walk, Shift creeps (slower,
// quieter), Q/F/E spend priced tools, 1/2/3 answer the
// bank-or-carry decision when it is on screen.
AQUA.keys = {};
AQUA.pressed = {};
AQUA.bindInput = function () {
  addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    if (!AQUA.keys[k]) AQUA.pressed[k] = true;
    AQUA.keys[k] = true;
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ']
        .includes(k)) e.preventDefault();
  });
  addEventListener('keyup', e => { AQUA.keys[e.key.toLowerCase()] = false; });
};
AQUA.moveVector = function () {
  const k = AQUA.keys;
  let x = (k.d || k.arrowright ? 1 : 0) - (k.a || k.arrowleft ? 1 : 0);
  let y = (k.s || k.arrowdown ? 1 : 0) - (k.w || k.arrowup ? 1 : 0);
  const m = Math.hypot(x, y) || 1;
  return { x: x / m, y: y / m, moving: x !== 0 || y !== 0,
           creep: !!k.shift };
};
AQUA.consumePressed = function () {
  const p = AQUA.pressed; AQUA.pressed = {}; return p;
};
