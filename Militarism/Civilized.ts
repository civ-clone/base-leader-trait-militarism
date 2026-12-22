import Leader from '@civ-clone/core-civilization/Leader';
import Militarism from '../Militarism';
import { MilitarismScale } from '@civ-clone/core-civilization/LeaderScale';
import TraitPlace from '@civ-clone/core-civilization/TraitPlace';
import { instance as traitPlaceRegistryInstance } from '@civ-clone/core-civilization/TraitPlaceRegistry';

export class Civilized extends Militarism {
  constructor(LeaderType: typeof Leader) {
    super(LeaderType, 0);
  }
}

// Where a leader with it stands, for whatever asks `leaderPlace`.
traitPlaceRegistryInstance.register(
  new TraitPlace(Civilized, MilitarismScale, -1)
);

export default Civilized;
