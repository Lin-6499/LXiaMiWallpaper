"use strict";
const common_vendor = require("../../common/vendor.js");
const api_apis = require("../../api/apis.js");
if (!Array) {
  const _easycom_uni_load_more2 = common_vendor.resolveComponent("uni-load-more");
  _easycom_uni_load_more2();
}
const _easycom_uni_load_more = () => "../../uni_modules/uni-load-more/components/uni-load-more/uni-load-more.js";
if (!Math) {
  _easycom_uni_load_more();
}
const _sfc_main = {
  __name: "classlist",
  setup(__props) {
    const wallList = common_vendor.ref([]);
    const classParam = common_vendor.ref({
      pageNum: 1,
      classid: null,
      pageSize: 12
    });
    const noData = common_vendor.ref(false);
    common_vendor.onLoad((e) => {
      common_vendor.index.__f__("log", "at pages/classlist/classlist.vue:35", e);
      let { id, name, type } = e;
      if (type)
        classParam.value.type = type;
      if (id)
        classParam.value.classid = id;
      getWallList();
      common_vendor.index.setNavigationBarTitle({
        title: name
      });
    });
    common_vendor.onReachBottom(() => {
      if (noData.value)
        return;
      classParam.value.pageNum++;
      common_vendor.index.__f__("log", "at pages/classlist/classlist.vue:51", classParam.value);
      getWallList(classParam.value);
    });
    const getWallList = async () => {
      let res;
      if (classParam.value.type)
        res = await api_apis.apiGetUserWallList(classParam.value);
      if (classParam.value.classid)
        res = await api_apis.apiGetWallList(classParam.value);
      wallList.value = [...wallList.value, ...res.data];
      if (classParam.value.pageSize > res.data.length)
        noData.value = true;
      common_vendor.index.setStorageSync("storageClassList", wallList.value.map((item) => {
        return {
          ...item,
          picurl: item.smallPicurl.replace("_small.webp", ".jpg")
        };
      }));
    };
    common_vendor.onShareAppMessage((res) => {
      return {
        title: "虾米壁纸",
        path: "/pages/classlist/classlist?id=" + classParam.value.classid + "&name=" + classParam.value.pageName
      };
    });
    common_vendor.onShareTimeline((res) => {
      return {
        title: "虾米壁纸",
        imageUrl: "/static/avatar/dd.gif",
        query: "id=" + classParam.value.classid + "&name=" + classParam.value.pageName
      };
    });
    common_vendor.onUnload(() => {
      common_vendor.index.removeStorageSync("storageClassList");
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: !wallList.value.length && !noData.value
      }, !wallList.value.length && !noData.value ? {
        b: common_vendor.p({
          status: "loading"
        })
      } : {}, {
        c: common_vendor.f(wallList.value, (item, k0, i0) => {
          return {
            a: item.smallPicurl,
            b: `/pages/preview/preview?id=${item._id}`,
            c: item._id
          };
        }),
        d: wallList.value.length || noData.value
      }, wallList.value.length || noData.value ? {
        e: common_vendor.p({
          status: noData.value ? "no-more" : "loading"
        })
      } : {});
    };
  }
};
_sfc_main.__runtimeHooks = 6;
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/classlist/classlist.js.map
