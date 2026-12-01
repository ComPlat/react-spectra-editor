"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _action_type = require("../constants/action_type");
/* eslint-disable prefer-object-spread, default-param-last */

const initialState = {
  btnSubmit: false
};
const legacyEditPeak = _action_type.EDITPEAK;
const statusReducer = (state = initialState, action) => {
  switch (action.type) {
    case _action_type.STATUS.TOGGLEBTNSUBMIT:
      return Object.assign({}, state, {
        btnSubmit: false
      } // !state.btnSubmit
      );
    case _action_type.STATUS.TOGGLEBTNALL:
      return Object.assign({}, state, {
        btnSubmit: false
      } // !state.btnSubmit
      );
    case _action_type.STATUS.ENABLEBTNALL:
    case legacyEditPeak.ADDPOSITIVE:
    case legacyEditPeak.RMPOSITIVE:
    case legacyEditPeak.ADDNEGATIVE:
    case legacyEditPeak.RMNEGATIVE:
    case _action_type.THRESHOLD.UPDATE_VALUE:
    case _action_type.THRESHOLD.RESET_VALUE:
      return Object.assign({}, state, {
        btnSubmit: false
      });
    case _action_type.LAYOUT.UPDATE:
      return Object.assign({}, state, {
        btnSubmit: false
      });
    case _action_type.MANAGER.RESETALL:
      return initialState;
    default:
      return initialState;
  }
};
var _default = exports.default = statusReducer;