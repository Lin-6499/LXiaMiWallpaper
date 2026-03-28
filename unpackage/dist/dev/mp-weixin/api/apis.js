"use strict";
const utils_request = require("../utils/request.js");
const API = {
  homeBanner: "/homeBanner",
  randomWall: "/randomWall",
  wallNewsList: "/wallNewsList",
  classify: "/classify",
  wallList: "/wallList",
  setupScore: "/setupScore",
  downloadWall: "/downloadWall",
  detailWall: "/detailWall",
  userWallList: "/userWallList",
  searchWall: "/searchWall"
};
const apiGetHomeBanner = () => utils_request.request({
  url: API.homeBanner
});
const apiGetRandomWall = () => utils_request.request({
  url: API.randomWall
});
const apiGetWallNewsList = (data = {}) => utils_request.request({
  url: API.wallNewsList,
  data
});
const apiGetClassify = (data = {}) => utils_request.request({
  url: API.classify,
  data
});
const apiGetWallList = (data = {}) => utils_request.request({
  url: API.wallList,
  data
});
const apiGetSetupScore = (data = {}) => utils_request.request({
  url: API.setupScore,
  data
});
const apiDownLoadWall = (data = {}) => utils_request.request({
  url: API.downloadWall,
  data
});
const apiGetDetailWall = (data = {}) => utils_request.request({
  url: API.detailWall,
  data
});
const apiGetUserWallList = (data = {}) => utils_request.request({
  url: API.userWallList,
  data
});
const apiSearchWall = (data = {}) => utils_request.request({
  url: API.searchWall,
  data
});
exports.apiDownLoadWall = apiDownLoadWall;
exports.apiGetClassify = apiGetClassify;
exports.apiGetDetailWall = apiGetDetailWall;
exports.apiGetHomeBanner = apiGetHomeBanner;
exports.apiGetRandomWall = apiGetRandomWall;
exports.apiGetSetupScore = apiGetSetupScore;
exports.apiGetUserWallList = apiGetUserWallList;
exports.apiGetWallList = apiGetWallList;
exports.apiGetWallNewsList = apiGetWallNewsList;
exports.apiSearchWall = apiSearchWall;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/apis.js.map
