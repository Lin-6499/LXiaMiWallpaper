<template>
	<view class="homeLayout pageBackground">
		<custom-nav-bar title="推荐"></custom-nav-bar>
		<view class="banner">
			<swiper 
			indicator-dots indicator-color="rgba(255,255,255,0.5)" indicator-active-color="#ffffff"
			autoplay circular >
				<swiper-item v-for="item in bannerList" :key="item._id">
					<navigator class="link" :url="`/pages/classlist/classlist?${item.url}`"  v-if="item.target=='self'">
						<image :src="item.picurl" mode="aspectFill"></image>
					</navigator>
					<navigator class="link" :url="item.url" target="miniProgram" :app-id="item.appid" v-else>
						<image :src="item.picurl" mode="aspectFill"></image>
					</navigator>
				</swiper-item>

			</swiper>
		</view>
		<view class="notice">
			<view class="left">
				<uni-icons type="notification-filled" size="25" ></uni-icons>
				<text class="text">公告</text>
			</view>
			<view class="center">	
				<swiper vertical autoplay circular interval="1500">
					<swiper-item v-for="item in noticeList" :key="item._id">
						<navigator url="/pages/notice/noticedetail">
							{{item.title}}
						</navigator>
					</swiper-item>
				</swiper>
			</view>
			<view class="right">
				<uni-icons type="right" size="25"></uni-icons>
			</view>
		</view>
		<view class="select">
			<common-title>
				<template #name>
					每日推荐
				</template>
				<template #custom>
					<view class="date">
						<uni-icons type="calendar" size="30"></uni-icons>
						<view class="text">
							<uni-dateformat :date="Date.now()" format="dd日" ></uni-dateformat>
						</view>
					</view>
				</template>
			</common-title>
			<view class="content">
				<scroll-view scroll-x>
					<view class="box" v-for="item in randomList" :key="item._id" @click="goPreview(item._id)">
						<image :src="item.smallPicurl" mode="aspectFill"></image>
					</view>
				</scroll-view>
			</view>
		</view>
		<view class="theme">
			<common-title>
				<template #name>
					专题精选
				</template>
				<template #custom>
					<view class="more">
						<navigator url="/pages/classify/classify" open-type="reLaunch">更多</navigator>
					</view>
				</template>
			</common-title>
			<view class="content">
				<theme-item v-for="item in classifyList" :key="item._id" :item="item"></theme-item>
				<theme-item :isMore="true"></theme-item>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue'
import {apiGetHomeBanner,apiGetRandomWall,apiGetWallNewsList,apiGetClassify} from '@/api/apis.js'
import {onShareAppMessage,onShareTimeline} from '@dcloudio/uni-app'
import path from 'path'


const bannerList = ref([])
const randomList = ref([])
const noticeList = ref([])
const classifyList = ref([])

// 图片详情页
const goPreview = (id)=>{
	uni.setStorageSync('storageClassList',randomList.value)
	uni.navigateTo({
		url:"/pages/preview/preview?id="+id
	})
	
}

const getBanner = async() => {
	let res = await apiGetHomeBanner()
	bannerList.value = res.data
}

const getDayRandom = async() => {
	let res = await apiGetRandomWall()
	randomList.value = res.data
	
}

const getNoticeList = async() => {
	let res = await apiGetWallNewsList({
		select:true
	})
	noticeList.value = res.data
}

const  getClassify = async() => {
	let res = await apiGetClassify({
		pageSize:8
	})
	classifyList.value = res.data
	
}

onShareAppMessage((res)=>{
	return {
		title:"虾米壁纸",
		path:'/pages/index/index'
	}
})
onShareTimeline((res)=>{
	return{
		title:"虾米壁纸",
		imageUrl:'/static/avatar/dd.gif'
	}
})

getNoticeList()
getDayRandom()
getBanner()
getClassify()
</script>

<style scoped lang="scss">

.homeLayout{

	.banner{
		padding: 30rpx 0;
		width: 750rpx;
		swiper{
			width: 750rpx;
			height: 340rpx;
			&-item{
				width: 100%;
				height: 100%;
				padding: 0 30rpx;
				.link{
					width: 100%;
					height: 100%;
					image{
						width: 100%;
						height: 100%;
						border-radius: 10rpx;
					}
				}

			}
		}
	}
	.notice{
		width: 690rpx;
		margin: 0 auto;
		height: 80rpx;
		line-height: 80rpx;
		display: flex;
		background-color: $background-color-1;
		border-radius: 80rpx;
		.left{
			height: 100%;
			width: 140rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			:deep(){
				.uni-icons{
					color: $brand-theme-color !important;
				}
			}
			.text{
				color: $brand-theme-color;
				font-weight: 600;
			}
		}
		.center{
			flex: 1;
			swiper{
				height: 100%;
				&-item{
					height: 100%;
					font-size: 30rpx;
					color: $text-font-color-3;
					overflow: hidden;
					white-space: nowrap;
					text-overflow: ellipsis;
				}
			}
		}
		.right{
			height: 100%;
			width: 70rpx;
		}
	}
	.select{
		padding-top: 50rpx;
		.content{
			width: 720rpx;
			margin-left: 30rpx;
			margin-top: 30rpx;
			scroll-view{
				white-space: nowrap;
				.box{
					display: inline-block;
					width: 200rpx;
					height: 430rpx;
					margin-right: 15rpx;
					image{
						width: 100%;
						height: 100%;
						border-radius: 10rpx;
					}
				}
				.box:last-child{
					margin-right: 30rpx;
				}
			}

		}
		.date{
			display: flex;
			align-items: center;
			color: $brand-theme-color;
			:deep(){
				.uni-icons{
					color: $brand-theme-color !important;
				}
			}
			.text{
				margin-left: 5rpx;
				font-size: 32rpx;
			}
		}
	}
	.theme{
		padding: 50rpx 0;
		.more{
			color:$text-font-color-3;
			font-size: 32rpx;
		}
		.content{
			margin-top: 30rpx;
			padding: 0 30rpx;
			display: grid;
			gap: 15rpx;
			grid-template-columns: repeat(3,1fr);
		}
	}

}

</style>
