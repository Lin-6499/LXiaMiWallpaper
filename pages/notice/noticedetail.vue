<template>
	<view class="noticeLayout">
		<view class="noticeTitile">
			<view class="title">
				<view class="tag">
					<uni-tag type="error" text="置顶" size="mini" inverted/>
				</view>
				<view class="text">欢迎关注社会你林少</view>
			</view>
			<view class="info">
				<view class="author">社会你林少</view>
				<view class="datetime">
					<uni-dateformat :date="new Date()" format="yyyy-MM-dd hh:mm:ss"></uni-dateformat>
				</view>
			</view>
			<view class="content">
				<image class="pic" src="/common/image/authorQR.png" mode="aspectFit"></image>
				<view class="text">
					扫码联系作者
				</view>
			</view>
			<view class="count">
				阅读 888
			</view>
		</view>
	</view>
</template>

<script setup>
	
</script>

<style lang="scss">
.noticeLayout{
	padding: 30rpx;
	.noticeTitile{
		.title{
			height: 100rpx;
			padding-bottom: 30rpx;
			display: flex;
			align-items: center;
			.tag{
				transform: scale(0.8);
				transform-origin: left center;
				flex-shrink: 0;
				margin-right: 20rpx;
			}
			.text{
				line-height: 1em;
				font-weight: 400;
				font-size: 50rpx;
			}
		}
		.info{
			padding-bottom: 30rpx;
			display: flex;
			align-items: center;
			color: $text-font-color-3;
			font-size: 26rpx;
			line-height: 1em;
			.author{
				margin-right: 20rpx;
			}
		}
		.content{
			display: flex;
			flex-direction: column;
			justify-content: center;
			.text{
				padding: 30rpx 0;
			}
		}
		.count{
			color: $text-font-color-3;
		}
	}
}

</style>
