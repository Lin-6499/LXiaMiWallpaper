<template>
	<view class="userLayout pageBackground" v-if="isLogin">
		<view :style="{height: getStatusBarHeight()+'px'}"></view>
		<view class="userInfo">
			<view class="avatar">
				<image class="pic" :src="avatarUrl"></image>
			</view>
			<view class="ip">{{nickName}}</view>
<!-- 			<view class="ip">192.168.1.103</view>
			<view class="address">来自：辽宁</view> -->
		</view>
		<view class="section">
			<view class="list">
				<navigator url="/pages/classlist/classlist?name=我的下载&type=download" class="row">
					<view class="left">
						<uni-icons type="download-filled" size="26"></uni-icons>
						<view class="text">我的下载</view>
					</view>
					<view class="right">
						<view class="text">10</view>
						<uni-icons type="right" size="26" color="#b0b0b0"></uni-icons>
					</view>
				</navigator>
				<navigator url="/pages/classlist/classlist?name=我的评分&type=score" class="row">
					<view class="left">
						<uni-icons type="star-filled" size="26"></uni-icons>
						<view class="text">我的评分</view>
					</view>
					<view class="right">
						<view class="text">10</view>
						<uni-icons type="right" size="26" color="#b0b0b0"></uni-icons>
					</view>
				</navigator>
				<navigator url="" class="row">
					<view class="left">
						<uni-icons type="chatboxes-filled" size="26"></uni-icons>
						<view class="text">联系客服</view>
					</view>
					<view class="right">
						<!-- <view class="text">10</view> -->
						<uni-icons type="right" size="26" color="#b0b0b0"></uni-icons>
					</view>
					<!-- #ifdef MP -->
					<button open-type="contact"></button>
					<!-- #endif -->
					<!-- #ifndef MP -->
					<button @click="cickContact"></button>
					<!-- #endif -->
				</navigator>
			</view>
		</view>
		<view class="section">
			<view class="list">
				<navigator url="" class="row">
					<view class="left">
						<uni-icons type="notification-filled" size="26"></uni-icons>
						<view class="text">订阅更新</view>
					</view>
					<view class="right">
						<!-- <view class="text">10</view> -->
						<uni-icons type="right" size="26" color="#b0b0b0"></uni-icons>
					</view>
				</navigator>
				<navigator url="" class="row">
					<view class="left">
						<uni-icons type="flag-filled" size="26"></uni-icons>
						<view class="text">常见问题</view>
					</view>
					<view class="right">
						<!-- <view class="text">10</view> -->
						<uni-icons type="right" size="26" color="#b0b0b0"></uni-icons>
					</view>
				</navigator>
			</view>
		</view>

	</view>

	<view class="userLayout pageBackground" v-if="!isLogin">
		<view :style="{height: getStatusBarHeight()+'px'}"></view>
		<view class="userInfo">
			<!-- 头像选择按钮：必须绑定 @chooseavatar 事件 -->
			<button class="avatar-wrapper" open-type="chooseAvatar" @chooseavatar="onChooseAvatar">
				<image class="pic" mode="aspectFill" :src="avatarUrl"></image>
			</button>
			<view class="avatar-tip">点击选择头像</view>

			<!-- 昵称填写：使用 v-model 双向绑定，type="nickname" 支持微信快捷填入 -->
			<view class="nickname">
				<text>昵称</text>
				<input type="nickname" v-model="nickName" placeholder="请填写昵称或使用微信昵称" maxlength="10"
					@blur="onNicknameBlur" 
				/>
			</view>
			<button type="default"  :style="{width: '50%'}" @click="submitUserInfo">一键登陆</button>
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue'
	import {
		getStatusBarHeight
	} from '@/utils/system.js'
	import {
		onLoad
	} from '@dcloudio/uni-app'
	const avatarUrl = ref('/static/avatar/default-avatar.png')
	const nickName = ref(null)
	const isLogin = ref(false)
	onLoad((e) => {
		const {userName,userAvatar} = uni.getStorageSync('userInfo')
		if(userName){
			nickName.value = userName
			avatarUrl.value = userAvatar
			isLogin.value = true
		}

	})
	const cickContact = () => {
		uni.makePhoneCall({
			phoneNumber: '15104086499'
		})
	}
	const submitUserInfo = () => {
		uni.setStorageSync('userInfo',{
			userAvatar:avatarUrl.value,
			userName:nickName.value
		})
		uni.reLaunch({
			url:'/pages/user/user'
		})
		
	}
	const onChooseAvatar = (e) => {
		const { avatarUrl:avatar } = e.detail; // 获取临时路径
		avatarUrl.value = avatar;
		console.log('选择的头像临时路径：', avatarUrl);
	}
	const onNicknameBlur = (e) => {
		console.log('昵称',nickName.value);
	}
	

</script>

<style lang="scss">
	.userLayout {

		.userInfo {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			padding: 50rpx 0;

			  .avatar-wrapper {
				width: 160rpx;
				height: 160rpx;
				border-radius: 50%;
				padding: 0; /* 移除 button 默认内边距 */
				background: transparent;
				border: none;
				overflow: hidden;
				margin-bottom: 16rpx;
					
				.pic {
				  width: 100%;
				  height: 100%;
				}
			  }

			 .nickname {
			   display: flex;
			   align-items: center;
			   justify-content: center;
			   width: 100%;
			   margin-top: 30rpx;
			   border-bottom: 1px solid #eee;
			   padding: 20rpx;
			 
			   text {
			     width: 120rpx;
			     font-size: 32rpx;
			     color: #333;
			   }
			 
			   input {
			     width: 400rpx;           /* 固定宽度 */
			     flex: none;
			     font-size: 31rpx;
			     padding: 10rpx 0;
			     border-bottom: 1px solid #ddd;
			     border-radius: 8rpx;
			     padding-left: 20rpx;
			   }
			 }

			.avatar {
				width: 160rpx;
				height: 160rpx;
				border-radius: 50%;
				overflow: hidden;

				.pic {
					width: 100%;
					height: 100%;
				}
			}

			.ip {
				font-size: 44rpx;
				color: $text-font-color-1;
			}

			.address {
				font-size: 28rpx;
				color: $text-font-color-2;
			}
		}

		.section {
			width: 690rpx;
			margin: 50rpx auto;
			border-radius: 10rpx;
			box-shadow: 0 0 30rpx rgba(0, 0, 0, 0.08);

			.list {
				.row {
					display: flex;
					height: 100rpx;
					border-bottom: 1px solid $border-color;
					align-items: center;
					justify-content: space-between;
					padding: 0 30rpx;
					position: relative;
					background: white;

					.left {
						display: flex;
						align-items: center;

						:deep {
							.uni-icons {
								color: $brand-theme-color !important;
							}
						}

						.text {
							padding-left: 20rpx;
							color: $text-font-color-3;
						}
					}

					.right {
						display: flex;
						align-items: center;

						:deep {
							.uni-icons {
								color: $text-font-color-3 !important;
							}
						}

						.text {
							color: $text-font-color-3;
							font-size: 28rpx;
							padding-right: 20rpx;
						}
					}

					button {
						position: absolute;
						width: 100%;
						height: 100%;
						top: 0;
						left: 0;
						opacity: 0;

					}
				}

				.row:last-child {
					border-bottom: none;
				}
			}
		}
	}
</style>