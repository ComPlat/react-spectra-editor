"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var d3 = _interopRequireWildcard(require("d3"));
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
const resetZoom = main => {
  main.svg.call(main.zoom.transform, d3.zoomIdentity);
  main.svg.selectAll('.brush').call(main.brush.move, null);
};
const MountZoom = (main, zoomed) => {
  const zoomedCb = event => zoomed(event, main);
  const resetZoomCb = event => {
    event.stopPropagation();
    event.preventDefault();
    resetZoom(main);
  };
  main.zoom.on('zoom', zoomedCb);
  main.svg.call(main.zoom).on('contextmenu.zoom', resetZoomCb);
};
var _default = exports.default = MountZoom;