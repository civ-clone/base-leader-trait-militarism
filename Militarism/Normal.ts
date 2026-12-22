import Leader from '@civ-clone/core-civilization/Leader';
import Militarism from '../Militarism';
import { MilitarismScale } from '@civ-clone/core-civilization/LeaderScale';
import TraitPlace from '@civ-clone/core-civilization/TraitPlace';
import { instance as traitPlaceRegistryInstance } from '@civ-clone/core-civilization/TraitPlaceRegistry';

export class Normal extends Militarism {
  /**
   * A save records this class by name, and the name is ambiguous:
   * `Normal` is declared by three leader-trait packages: aggression, development and militarism.
   *
   * Without a tag, `ClassRegistry` refuses to register either one — a
   * save naming it could hydrate into the wrong class — so the engine
   * would load with the type missing rather than wrong. This is
   * 02-design-review.md §7 applied where it is load-bearing rather than
   * across all 303 classes.
   *
   * Internal references keep the short name: this is the persisted
   * identity, not the export. `import Normal from …` is unchanged.
   */
  static readonly type = 'MilitarismNormal';

  constructor(LeaderType: typeof Leader) {
    super(LeaderType, 0.5);
  }
}

// Where a leader with it stands, for whatever asks `leaderPlace`.
traitPlaceRegistryInstance.register(new TraitPlace(Normal, MilitarismScale, 0));

export default Normal;
