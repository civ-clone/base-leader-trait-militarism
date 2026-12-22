"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Civilized = void 0;
const Militarism_1 = require("../Militarism");
const LeaderScale_1 = require("@civ-clone/core-civilization/LeaderScale");
const TraitPlace_1 = require("@civ-clone/core-civilization/TraitPlace");
const TraitPlaceRegistry_1 = require("@civ-clone/core-civilization/TraitPlaceRegistry");
class Civilized extends Militarism_1.default {
    constructor(LeaderType) {
        super(LeaderType, 0);
    }
}
exports.Civilized = Civilized;
// Where a leader with it stands, for whatever asks `leaderPlace`.
TraitPlaceRegistry_1.instance.register(new TraitPlace_1.default(Civilized, LeaderScale_1.MilitarismScale, -1));
exports.default = Civilized;
//# sourceMappingURL=Civilized.js.map