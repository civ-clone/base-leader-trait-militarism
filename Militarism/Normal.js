"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Normal = void 0;
const Militarism_1 = require("../Militarism");
const LeaderScale_1 = require("@civ-clone/core-civilization/LeaderScale");
const TraitPlace_1 = require("@civ-clone/core-civilization/TraitPlace");
const TraitPlaceRegistry_1 = require("@civ-clone/core-civilization/TraitPlaceRegistry");
class Normal extends Militarism_1.default {
    constructor(LeaderType) {
        super(LeaderType, 0.5);
    }
}
exports.Normal = Normal;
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
Normal.type = 'MilitarismNormal';
// Where a leader with it stands, for whatever asks `leaderPlace`.
TraitPlaceRegistry_1.instance.register(new TraitPlace_1.default(Normal, LeaderScale_1.MilitarismScale, 0));
exports.default = Normal;
//# sourceMappingURL=Normal.js.map