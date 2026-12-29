'use client';

import { useState } from 'react';
import { Plate } from './Plate';

/** Figure 1. It drifts very slowly, and the visitor can stop it. */
export function HeroPlate() {
  const [moving, setMoving] = useState(true);
  return (
    <figure className="plate">
      <Plate name="convergence" drift paused={!moving} label="Engraved drawing of eleven ruled surfaces, each made of straight hairlines. They gather from the left, pass through one off-centre point, and open to the right in a new arrangement." />
      <figcaption>
        Fig. 1. Convergence <span>Eleven surfaces share one point.</span>
        <button type="button" onClick={() => setMoving(!moving)} aria-label={moving ? 'Pause the figure’s movement' : 'Resume the figure’s movement'}>{moving ? 'Pause' : 'Resume'}</button>
      </figcaption>
    </figure>
  );
}
