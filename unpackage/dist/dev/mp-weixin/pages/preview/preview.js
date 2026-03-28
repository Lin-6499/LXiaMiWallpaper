"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_system = require("../../utils/system.js");
const api_apis = require("../../api/apis.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_uni_dateformat2 = common_vendor.resolveComponent("uni-dateformat");
  const _easycom_uni_rate2 = common_vendor.resolveComponent("uni-rate");
  const _easycom_uni_popup2 = common_vendor.resolveComponent("uni-popup");
  (_easycom_uni_icons2 + _easycom_uni_dateformat2 + _easycom_uni_rate2 + _easycom_uni_popup2)();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_uni_dateformat = () => "../../uni_modules/uni-dateformat/components/uni-dateformat/uni-dateformat.js";
const _easycom_uni_rate = () => "../../uni_modules/uni-rate/components/uni-rate/uni-rate.js";
const _easycom_uni_popup = () => "../../uni_modules/uni-popup/components/uni-popup/uni-popup.js";
if (!Math) {
  (_easycom_uni_icons + _easycom_uni_dateformat + _easycom_uni_rate + _easycom_uni_popup)();
}
const _sfc_main = {
  __name: "preview",
  setup(__props) {
    const showMask = common_vendor.ref(true);
    const popupInfo = common_vendor.ref(null);
    const popupScore = common_vendor.ref(null);
    const userScore = common_vendor.ref(0);
    const classList = common_vendor.ref([]);
    const classIndex = common_vendor.ref(null);
    const readImage = common_vendor.ref([]);
    const isScore = common_vendor.ref(false);
    const currentInfo = common_vendor.ref(null);
    const previewId = common_vendor.ref(null);
    classList.value = common_vendor.index.getStorageSync("storageClassList").map((item) => {
      return {
        ...item,
        picurl: item.smallPicurl.replace("_small.webp", ".jpg")
      };
    });
    common_vendor.onLoad(async (e) => {
      if (e.type == "share") {
        let res = await api_apis.apiGetDetailWall({
          id: e.id
        });
        common_vendor.index.__f__("log", "at pages/preview/preview.vue:146", "壁纸信息", res);
        if (res.errCode === 0) {
          classList.value = res.data.map((item) => {
            return {
              ...item,
              picurl: item.smallPicurl.replace("_small.webp", ".jpg")
            };
          });
        }
      }
      classIndex.value = classList.value.findIndex((item) => item._id == e.id);
      common_vendor.index.__f__("log", "at pages/preview/preview.vue:158", e);
      common_vendor.index.__f__("log", "at pages/preview/preview.vue:159", classIndex.value);
      previewId.value = e.id;
      imgEconomy();
      currentInfo.value = classList.value[classIndex.value];
      common_vendor.index.__f__("log", "at pages/preview/preview.vue:163", currentInfo.value);
    });
    const changeSwiper = (e) => {
      classIndex.value = e.detail.current;
      imgEconomy();
    };
    const toBack = () => {
      common_vendor.index.navigateBack({
        success: () => {
        },
        fail: () => {
          common_vendor.index.reLaunch({
            url: "/pages/index/index"
          });
        }
      });
    };
    const clickPopupScore = () => {
      if (currentInfo.value.userScore) {
        userScore.value = currentInfo.value.userScore;
        isScore.value = true;
      }
      popupScore.value.open();
    };
    const clickCloseScorePopup = () => {
      popupScore.value.close();
      isScore.value = false;
      userScore.value = 0;
    };
    const maskChange = () => {
      showMask.value = !showMask.value;
    };
    const clickPopupInfo = () => {
      popupInfo.value.open();
    };
    const clickCloseInfoPopup = () => {
      popupInfo.value.close();
    };
    const submitScore = async () => {
      common_vendor.index.showLoading({
        title: "加载中..."
      });
      common_vendor.index.__f__("log", "at pages/preview/preview.vue:217", "提交评分", currentInfo.value);
      const res = await api_apis.apiGetSetupScore({
        classid: currentInfo.value.classid,
        wallId: currentInfo.value._id,
        userScore: userScore.value
      });
      common_vendor.index.__f__("log", "at pages/preview/preview.vue:224", "评分结果", res);
      common_vendor.index.hideLoading();
      if (res.errCode === 0) {
        common_vendor.index.showToast({
          title: "评分成功！"
        });
        currentInfo.value.userScore = userScore.value;
        common_vendor.index.setStorageSync("storageClassList", classList.value);
        clickCloseScorePopup();
      }
    };
    const imgEconomy = () => {
      readImage.value.push(
        (classList.value.length + classIndex.value - 1) % classList.value.length,
        (classList.value.length + classIndex.value) % classList.value.length,
        (classList.value.length + classIndex.value + 1) % classList.value.length
      );
      readImage.value = [...new Set(readImage.value)];
    };
    const clickDownLoad = async () => {
      try {
        common_vendor.index.showLoading({
          title: "下载中...",
          mask: true
        });
        let res = await api_apis.apiDownLoadWall({
          classid: currentInfo.classid,
          wallId: currentInfo._id
        });
        common_vendor.index.getImageInfo({
          src: currentInfo.value.picurl,
          success: (res2) => {
            common_vendor.index.saveImageToPhotosAlbum({
              filePath: res2.path,
              success: (res3) => {
                common_vendor.index.__f__("log", "at pages/preview/preview.vue:270", "下载成功", res3);
              },
              fail: (err) => {
                if (err.errMsg === "saveImageToPhotosAlbum:fail cancel") {
                  common_vendor.index.showToast({
                    title: "保存失败，请重试！",
                    icon: "none"
                  });
                  return;
                }
                common_vendor.index.showModal({
                  title: "提示",
                  content: "需要授权保存相册",
                  success: (res3) => {
                    common_vendor.index.__f__("log", "at pages/preview/preview.vue:284", "confrim", res3);
                    if (res3.confirm) {
                      common_vendor.index.openSetting({
                        success: (setting) => {
                          if (res3.authSetting["scope.writePhotosAlbum"]) {
                            common_vendor.index.showToast({
                              title: "授权成功",
                              icon: "none"
                            });
                          } else {
                            common_vendor.index.showToast({
                              title: "授权失败",
                              icon: "none"
                            });
                          }
                        }
                      });
                    }
                  }
                });
              },
              complete: () => {
                common_vendor.index.hideLoading();
              }
            });
          }
        });
      } catch (err) {
        common_vendor.index.__f__("log", "at pages/preview/preview.vue:317", "err", err);
        common_vendor.index.hideLoading();
      }
    };
    common_vendor.onShareAppMessage((res) => {
      return {
        title: "虾米壁纸",
        path: "/pages/preview/preview?id=" + previewId.value + "&type=share"
      };
    });
    common_vendor.onShareTimeline((res) => {
      return {
        title: "虾米壁纸",
        imageUrl: "/static/avatar/dd.gif",
        query: "id=" + previewId.value + "&type=share"
      };
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: currentInfo.value
      }, currentInfo.value ? {
        b: common_vendor.f(classList.value, (item, index, i0) => {
          return common_vendor.e({
            a: readImage.value.includes(index)
          }, readImage.value.includes(index) ? {
            b: common_vendor.o(maskChange, item._id),
            c: item.picurl
          } : {}, {
            d: item._id
          });
        }),
        c: classIndex.value,
        d: common_vendor.o(changeSwiper),
        e: common_vendor.p({
          type: "back",
          size: "36"
        }),
        f: common_vendor.unref(utils_system.getStatusBarHeight)() + "px",
        g: common_vendor.o(toBack),
        h: common_vendor.t(classIndex.value + 1),
        i: common_vendor.t(classList.value.length),
        j: common_vendor.p({
          date: /* @__PURE__ */ new Date(),
          format: "hh:mm"
        }),
        k: common_vendor.p({
          date: /* @__PURE__ */ new Date(),
          format: "MM月dd日"
        }),
        l: common_vendor.p({
          type: "info",
          size: "36"
        }),
        m: common_vendor.o(clickPopupInfo),
        n: common_vendor.p({
          type: "hand-up",
          size: "36"
        }),
        o: common_vendor.t(currentInfo.value.score),
        p: common_vendor.o(clickPopupScore),
        q: common_vendor.p({
          type: "download",
          size: "36"
        }),
        r: common_vendor.o(clickDownLoad),
        s: showMask.value,
        t: common_vendor.o(clickCloseInfoPopup),
        v: common_vendor.p({
          type: "closeempty",
          size: "26"
        }),
        w: common_vendor.t(currentInfo.value._id),
        x: common_vendor.t(currentInfo.value.nickname),
        y: common_vendor.p({
          readonly: true,
          value: currentInfo.value.score
        }),
        z: common_vendor.t(currentInfo.value.score),
        A: common_vendor.t(currentInfo.value.description),
        B: common_vendor.f(currentInfo.value.tabs, (item, k0, i0) => {
          return {
            a: common_vendor.t(item),
            b: item
          };
        }),
        C: common_vendor.sr(popupInfo, "fc8394cc-6", {
          "k": "popupInfo"
        }),
        D: common_vendor.p({
          type: "bottom",
          ["border-radius"]: "10px 10px 0 0",
          ["background-color"]: "white"
        }),
        E: common_vendor.t(isScore.value ? "该壁纸已评分~" : "壁纸评分"),
        F: common_vendor.o(clickCloseScorePopup),
        G: common_vendor.p({
          type: "closeempty",
          size: "26"
        }),
        H: common_vendor.o(($event) => userScore.value = $event),
        I: common_vendor.p({
          size: "30",
          color: "#b9b9b9",
          allowHalf: true,
          disabled: isScore.value,
          ["disabled-color"]: "#FFCA3E",
          modelValue: userScore.value
        }),
        J: common_vendor.t(userScore.value),
        K: common_vendor.o(submitScore),
        L: !userScore.value || isScore.value,
        M: common_vendor.sr(popupScore, "fc8394cc-9", {
          "k": "popupScore"
        }),
        N: common_vendor.p({
          ["is-mask-click"]: false
        })
      } : {});
    };
  }
};
_sfc_main.__runtimeHooks = 6;
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/preview/preview.js.map
