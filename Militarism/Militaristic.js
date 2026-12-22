"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Militaristic = void 0;
const Militarism_1 = require("../Militarism");
const LeaderScale_1 = require("@civ-clone/core-civilization/LeaderScale");
const TraitPlace_1 = require("@civ-clone/core-civilization/TraitPlace");
const TraitPlaceRegistry_1 = require("@civ-clone/core-civilization/TraitPlaceRegistry");
class Militaristic extends Militarism_1.default {
    constructor(LeaderType) {
        super(LeaderType, 1);
    }
}
exports.Militaristic = Militaristic;
// Where a leader with it stands, for whatever asks `leaderPlace`.
TraitPlaceRegistry_1.instance.register(new TraitPlace_1.default(Militaristic, LeaderScale_1.MilitarismScale, 1));
exports.default = Militaristic;
//# sourceMappingURL=Militaristic.js.map