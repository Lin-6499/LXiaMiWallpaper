"use strict";
const common_vendor = require("../common/vendor.js");
const getStatusBarHeight = () => common_vendor.index.getSystemInfoSync().statusBarHeight || 0;
const getTitleBarHeight = () => {
  if (common_vendor.index.getMenuButtonBoundingClientRect) {
    let { top, height } = common_vendor.index.getMenuButtonBoundingClientRect();
    return (top - getStatusBarHeight()) * 2 + height;
  } else {
    return 40;
  }
};
const navBarHeight = () => getStatusBarHeight() + getTitleBarHeight();
exports.getStatusBarHeight = getStatusBarHeight;
exports.getTitleBarHeight = getTitleBarHeight;
exports.navBarHeight = navBarHeight;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/system.js.map
