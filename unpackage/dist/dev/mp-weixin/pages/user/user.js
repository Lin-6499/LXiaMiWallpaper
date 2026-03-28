"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_system = require("../../utils/system.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
const _sfc_main = {
  __name: "user",
  setup(__props) {
    const avatarUrl = common_vendor.ref("/static/avatar/default-avatar.png");
    const nickName = common_vendor.ref(null);
    const isLogin = common_vendor.ref(false);
    common_vendor.onLoad((e) => {
      const { userName, userAvatar } = common_vendor.index.getStorageSync("userInfo");
      if (userName) {
        nickName.value = userName;
        avatarUrl.value = userAvatar;
        isLogin.value = true;
      }
    });
    const submitUserInfo = () => {
      common_vendor.index.setStorageSync("userInfo", {
        userAvatar: avatarUrl.value,
        userName: nickName.value
      });
      common_vendor.index.reLaunch({
        url: "/pages/user/user"
      });
    };
    const onChooseAvatar = (e) => {
      const { avatarUrl: avatar } = e.detail;
      avatarUrl.value = avatar;
      common_vendor.index.__f__("log", "at pages/user/user.vue:140", "选择的头像临时路径：", avatarUrl);
    };
    const onNicknameBlur = (e) => {
      common_vendor.index.__f__("log", "at pages/user/user.vue:143", "昵称", nickName.value);
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: isLogin.value
      }, isLogin.value ? {
        b: common_vendor.unref(utils_system.getStatusBarHeight)() + "px",
        c: avatarUrl.value,
        d: common_vendor.t(nickName.value),
        e: common_vendor.p({
          type: "download-filled",
          size: "26"
        }),
        f: common_vendor.p({
          type: "right",
          size: "26",
          color: "#b0b0b0"
        }),
        g: common_vendor.p({
          type: "star-filled",
          size: "26"
        }),
        h: common_vendor.p({
          type: "right",
          size: "26",
          color: "#b0b0b0"
        }),
        i: common_vendor.p({
          type: "chatboxes-filled",
          size: "26"
        }),
        j: common_vendor.p({
          type: "right",
          size: "26",
          color: "#b0b0b0"
        }),
        k: common_vendor.p({
          type: "notification-filled",
          size: "26"
        }),
        l: common_vendor.p({
          type: "right",
          size: "26",
          color: "#b0b0b0"
        }),
        m: common_vendor.p({
          type: "flag-filled",
          size: "26"
        }),
        n: common_vendor.p({
          type: "right",
          size: "26",
          color: "#b0b0b0"
        })
      } : {}, {
        o: !isLogin.value
      }, !isLogin.value ? {
        p: common_vendor.unref(utils_system.getStatusBarHeight)() + "px",
        q: avatarUrl.value,
        r: common_vendor.o(onChooseAvatar),
        s: common_vendor.o(onNicknameBlur),
        t: nickName.value,
        v: common_vendor.o(($event) => nickName.value = $event.detail.value),
        w: common_vendor.o(submitUserInfo)
      } : {});
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/user/user.js.map
