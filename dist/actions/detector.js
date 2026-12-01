"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.updateDetector = void 0;
var _action_type = require("../constants/action_type");
const updateDetector = payload => ({
  type: _action_type.SEC.UPDATE_DETECTOR,
  payload
});
exports.updateDetector = updateDetector;