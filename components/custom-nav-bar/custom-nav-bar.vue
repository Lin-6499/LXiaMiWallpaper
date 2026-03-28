<template>
	<veiw class="layout">
		<view class="navbar">
			<view class="space" :style="{height:getStatusBarHeight() +'px'}"></view>
			<view class="titleBar" :style="{height:getTitleBarHeight()+'px'}">
				<view class="title">{{title}}</view>
				<navigator class="search" url="/pages/search/search">
					<uni-icons type="search" size="24"></uni-icons>
					<text class="text">搜索</text>
				</navigator>
			</view>
		</view>
		<view class="fill" :style="{height:navBarHeight()+'px'}"></view>
	</veiw>
	
</template>

<script setup>
import { ref } from 'vue'
import {getTitleBarHeight,getStatusBarHeight,navBarHeight} from '@/utils/system.js'
defineProps({
	title:{
		type:String,
		default:''
	}
})

</script>

<style lang="scss">
.layout{
	.navbar{
		position: fixed;
		background:
		//  渐变
		linear-gradient(to bottom,transparent,#fff 600rpx),
		linear-gradient(to right,#29A2C6,#FFCB18);
		top: 0;
		left: 0;
		z-index: 10;
		width: 100vw;
		display: flex;
		flex-direction: column;
		.space{
			
		}
		.titleBar{
			display: flex;
			align-items: center;
			padding:0 30rpx;
			.title{
				font-size: 50rpx;
				font-weight: 600;
				line-height: 1em;
			}
			.search{
				display: flex;
				align-items: center;
				justify-content: left;
				margin-left: 30rpx;
				background: rgba(0, 0, 0, 0.1);
				border-radius: 40rpx;
				width: 240rpx;
				padding: 0 25rpx;
				.text{
					color: $text-font-color-2;
				}
			}
		}
	}
}	
	
</style>