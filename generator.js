"use strict";

// Deterministic template parts that assemble into the one-line entry.
const OPENING = "I read your text, ";
const COMPOSED = "composed a brilliant reply in my head, ";
const GLOW = "felt the warm glow of having answered, ";
const FILING = 'and then my brain filed it under "sent."';

function generateEntry() {
  return [OPENING, COMPOSED, GLOW, FILING].join("");
}

module.exports = { generateEntry };
