<template>
	<view class="themeItem">
		<navigator class="box" :url="`/pages/classlist/classlist?id=${item._id}&name=${item.name}`" v-if="!isMore">
			<image class="pic" :src="item.picurl" mode="aspectFill"></image>
			<view class="mask">{{item.name}}</view>
			<view class="tab" v-if="compareTimestamp(item.updateTime)">{{compareTimestamp(item.updateTime)}}前更新</view>
		</navigator>
		<navigator class="box more" url="/pages/classify/classify" open-type="reLaunch" v-if="isMore">
			<image class="pic" src="/static/wallpaper/more.jpg" mode="aspectFill"></image>
			<view class="mask">
				<view class="text">更多</view>
				<uni-icons type="more-filled" size="34" color="#eee"></uni-icons>
			</view>
		</navigator>
	</view>
</template>

<script setup>
import { compareTimestamp } from '../../utils/common';
defineProps({
	isMore:{
		type:Boolean,
		default:false
	},
	item:{
		type:Object,
		default(){
			return {
				name:'默认名称',
				picurl:'../../common/image/classify1.jpg',
				updateTime: Date.now() - 1000*60*60*5
			}
		}
	}
})
</script>

<style lang="scss">
.themeItem{
	.box{
		height: 340rpx;
		border-radius: 10rpx;
		overflow: hidden;
		position: relative;
		.pic{
			width: 100%;
			height: 100%;
		}
		.mask{
			position: absolute;
			width: 100%;
			height: 70rpx;
			bottom: 0;
			left: 0;
			display: flex;
			align-items: center;
			justify-content: center;
			background: rgba(0,0,0,0.2);
			color: #fff;
			backdrop-filter: blur(10rpx);
			font-weight: 600;
			font-size: 30rpx;
		}
		.tab{
			position: absolute;
			left: 0;
			top: 0;
			background: rgba(250,129,90,0.7);
			border-radius: 0 0 10rpx;
			padding: 6rpx 14rpx;
			// 设置模糊
			backdrop-filter: blur(10rpx);
			font-size: 22rpx;
			color: #fff;
			// 缩放
			transform: scale(0.8);
			// 左上角基准
			transform-origin: left top;
		}
	}
	.box.more{
		.mask{
			height: 100%;
			flex-direction: column;
			.text{
				font-size: 28rpx;
			}
		}
	}
}
	
</style>