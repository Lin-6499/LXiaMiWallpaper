import {request} from '@/utils/request.js'
const API = {
	homeBanner:'/homeBanner',
	randomWall:'/randomWall',
	wallNewsList:'/wallNewsList',
	classify:'/classify',
	wallList:'/wallList',
	setupScore:'/setupScore',
	downloadWall:'/downloadWall',
	detailWall:'/detailWall',
	userWallList:'/userWallList',
	searchWall:'/searchWall'
}

// 获取首页海报
export const apiGetHomeBanner = () => request({
	url:API.homeBanner
})

// 获取随便9张壁纸
export const apiGetRandomWall = () => request({
	url:API.randomWall
})

// 壁纸咨询公告列表
export const apiGetWallNewsList = (data={}) => request({
	url:API.wallNewsList,
	data
})
// 壁纸分类
export const apiGetClassify = (data={}) => request({
	url:API.classify,
	data
})
// 分类对应壁纸列表
export const apiGetWallList = (data={}) => request({
	url:API.wallList,
	data
})
// 为壁纸评分
export const apiGetSetupScore = (data={}) => request({
	url:API.setupScore,
	data
})
// 壁纸下载
export const apiDownLoadWall = (data={}) => request({
	url:API.downloadWall,
	data
})
// 单个壁纸详情
export const apiGetDetailWall = (data={}) => request({
	url:API.detailWall,
	data
})
// 我的评分/下载列表
export const apiGetUserWallList = (data={}) => request({
	url:API.userWallList,
	data
}) 
// 搜索壁纸
export const apiSearchWall = (data={}) => request({
	url:API.searchWall,
	data
})


