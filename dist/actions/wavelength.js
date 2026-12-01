"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.updateWaveLength = void 0;
var _action_type = require("../constants/action_type");
/* eslint-disable import/prefer-default-export */

const updateWaveLength = payload => ({
  type: _action_type.XRD.UPDATE_WAVE_LENGTH,
  payload
});
exports.updateWaveLength = updateWaveLength;