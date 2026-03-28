<template>
	<view class="classlist">
		<view class="loadingLayout" v-if="!wallList.length && !noData">
			<uni-load-more status="loading"/>
		</view>
		<view class="content">
			<navigator class="item" :url="`/pages/preview/preview?id=${item._id}`" v-for="item in wallList" :key="item._id">
				<image class="pic" :src="item.smallPicurl" mode="aspectFill"></image>
			</navigator>
		</view>
		<view class="loadingLayout" v-if="wallList.length || noData">
			<uni-load-more :status="noData?'no-more':'loading'"/>
		</view>
		<view class="safeBottomHeight"></view>
	</view>
</template>

<script setup>
	
import { ref } from 'vue';
import {apiGetWallList,apiGetUserWallList} from '@/api/apis.js';
import {onLoad,onUnload,onReachBottom,onShareAppMessage,onShareTimeline} from '@dcloudio/uni-app';
import { goHome } from '../../utils/common';
const wallList = ref([])
const classParam = ref({
	pageNum:1,
	classid:null,
	pageSize:12
})
const noData = ref(false)

onLoad((e)=>{
	let res;
	// apiGetUserWallList
	console.log(e);
	let {id,name,type} = e
	// if(!id||!name){
	// 	goHome()
	// }
	if(type)classParam.value.type = type
	if(id)classParam.value.classid = id
	getWallList()
	uni.setNavigationBarTitle({
		title:name
	})
})
onReachBottom(( )=>{
	if(noData.value) 
	return
	classParam.value.pageNum++
	console.log(classParam.value)
	getWallList(classParam.value)
})

const getWallList = async() => {
	let res;
	if(classParam.value.type) res = await apiGetUserWallList(classParam.value)
	if(classParam.value.classid) res = await apiGetWallList(classParam.value)
	wallList.value = [...wallList.value,... res.data]
	if(classParam.value.pageSize > res.data.length)
	noData.value = true
	uni.setStorageSync('storageClassList',wallList.value.map(item => {
		return {
			...item,
			picurl:item.smallPicurl.replace('_small.webp','.jpg')
		}
	}))
}
onShareAppMessage((res)=>{
	return {
		title:"虾米壁纸",
		path:'/pages/classlist/classlist?id='+classParam.value.classid+'&name='+classParam.value.pageName
	}
})
onShareTimeline((res)=>{
	return{
		title:"虾米壁纸",
		imageUrl:'/static/avatar/dd.gif',
		query:'id='+classParam.value.classid+'&name='+classParam.value.pageName
	}
})
onUnload(()=>{
	uni.removeStorageSync('storageClassList')
})
</script>

<style lang="scss">
.classlist{
	.content{
		padding: 5rpx;
		display: grid;
		grid-template-columns: repeat(3,1fr);
		gap: 5rpx;
		.item{
			height: 460rpx;
			.pic{
				width: 100%;
				height: 100%;
				display: block;
			}
		}
	}
}	       
</style>
