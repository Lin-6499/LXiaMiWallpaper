<template>
	<view class="preview"  v-if="currentInfo">
		<swiper circular :current="classIndex" @change="changeSwiper">
			<swiper-item v-for="(item,index) in classList" :key="item._id">
				<image v-if="readImage.includes(index)" @click="maskChange" class="pic" :src="item.picurl"
					mode="aspectFill"></image>
			</swiper-item>
		</swiper>
		<view class="mask" v-show="showMask">
			<view class="goBack" :style="{top:getStatusBarHeight()+'px'}" @click="toBack">
				<uni-icons type="back" size="36"></uni-icons>
			</view>
			<view class="count">{{classIndex+1}} / {{classList.length}}</view>
			<view class="time">
				<uni-dateformat :date="new Date()" format="hh:mm"></uni-dateformat>
			</view>
			<view class="date">
				<uni-dateformat :date="new Date()" format="MM月dd日"></uni-dateformat>
			</view>
			<view class="footer">
				<view class="box" @click="clickPopupInfo">
					<uni-icons type="info" size="36"></uni-icons>
					<view class="text">详情</view>
				</view>
				<view class="box" @click="clickPopupScore">
					<uni-icons type="hand-up" size="36"></uni-icons>
					<view class="text">{{currentInfo.score}}</view>
				</view>
				<view class="box" @click="clickDownLoad">
					<uni-icons type="download" size="36"></uni-icons>
					<view class="text">下载</view>
				</view>
			</view>
		</view>
		<view class="popup">
			<uni-popup ref="popupInfo" type="bottom" border-radius="10px 10px 0 0" background-color='white'>
				<view class="popupInfo">
					<view class="popupHeader">
						<view></view>
						<view class="title">壁纸信息</view>
						<view class="closeIcons">
							<uni-icons type="closeempty" size="26" @click="clickCloseInfoPopup"></uni-icons>
						</view>
					</view>
					<scroll-view scroll-y="true">
						<view class="content" >
							<view class="row">
								<view class="label">壁纸ID：</view>
								<view class="text">{{currentInfo._id}}</view>
							</view>
<!-- 							<view class="row classText">
								<view class="label">分类：</view>
								<view class="text">明星美女</view>
							</view> -->
							<view class="row">
								<view class="label">发布者：</view>
								<view class="text">{{currentInfo.nickname}}</view>
							</view>
							<view class="row">
								<view class="label">评分：</view>
								<view class="rate">
									<uni-rate readonly :value="currentInfo.score"></uni-rate>
									<view class="text">{{currentInfo.score}}分</view>
								</view>
							</view>
							<view class="row">
								<view class="label">摘要：</view>
								<view class="text">{{currentInfo.description}}</view>
							</view>
							<view class="row">
								<view class="label">标签：</view>
								<view class="tag">
									<view class="tagItem" v-for="item in currentInfo.tabs" :key="item">{{item}}</view>
								</view>
							</view>
							<view class="copyright">
								版权声明
							</view>
						</view>
					</scroll-view>
				</view>
			</uni-popup>

			<uni-popup ref="popupScore" :is-mask-click="false">
				<view class="popupScore">
					<view class="popupHeader">
						<view></view>
						<view class="title">{{isScore?"该壁纸已评分~":"壁纸评分"}}</view>
						<view class="closeIcons">
							<uni-icons type="closeempty" size="26" @click="clickCloseScorePopup"></uni-icons>
						</view>
					</view>
					<view class="content">
						<uni-rate size="30" color="#b9b9b9" v-model="userScore" allowHalf :disabled="isScore"
							disabled-color="#FFCA3E"></uni-rate>
						<view class="text">{{userScore}} 分</view>
					</view>
					<view class="popupFooter">
						<button @click="submitScore" size="mini" plain :disabled="!userScore || isScore">确定评分</button>
					</view>
				</view>
			</uni-popup>
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	import {
		getStatusBarHeight
	} from '@/utils/system.js'
	import {
		onLoad,
		onShareAppMessage,
		onShareTimeline
	} from '@dcloudio/uni-app'
	import {
		apiGetSetupScore,
		apiDownLoadWall,
		apiGetDetailWall
	} from '../../api/apis';
	const showMask = ref(true)
	const popupInfo = ref(null)
	const popupScore = ref(null)
	const userScore = ref(0)
	const classList = ref([])
	const classIndex = ref(null)
	const readImage = ref([])
	const isScore = ref(false)
	const currentInfo = ref(null)
	const previewId = ref(null)
	classList.value = uni.getStorageSync('storageClassList').map(item => {
		return{
			...item,
			picurl:item.smallPicurl.replace('_small.webp','.jpg')
		}
	})
	
	onLoad(async(e) => {
		if(e.type == 'share'){
			let res = await apiGetDetailWall({
				id:e.id
			})
			console.log('壁纸信息',res);
			if(res.errCode === 0){
				classList.value = res.data.map(item => {
					return {
						...item,
						picurl:item.smallPicurl.replace('_small.webp','.jpg')
					}
				})
			
			}
		}
		classIndex.value = classList.value.findIndex(item => item._id == e.id)
		console.log(e);
		console.log(classIndex.value);
		previewId.value = e.id
		imgEconomy()
		currentInfo.value = classList.value[classIndex.value]
		console.log(currentInfo.value);
	})

	// 滑块事件监听
	const changeSwiper = (e) => {
		classIndex.value = e.detail.current
		imgEconomy()
	}
	// 返回上一页
	const toBack = () => {
		
		uni.navigateBack({
			success: () => {
				
			},
			fail: () => {
				uni.reLaunch({
					url:'/pages/index/index'
				})
			}
		})
		
	}
	// 打开评分弹出层
	const clickPopupScore = () => {
		if (currentInfo.value.userScore) {
			userScore.value = currentInfo.value.userScore
			isScore.value = true
		}
		popupScore.value.open()
	}
	// 关闭评分弹出层
	const clickCloseScorePopup = () => {
		popupScore.value.close()
		isScore.value = false
		userScore.value = 0
	}
	// 遮罩层隐藏
	const maskChange = () => {
		showMask.value = !showMask.value
	}
	// 打开详情弹出层
	const clickPopupInfo = () => {
		popupInfo.value.open()
	}
	// 关闭详情弹出层
	const clickCloseInfoPopup = () => {
		popupInfo.value.close()
	}
	// 提交评分	
	const submitScore = async () => {
		uni.showLoading({
			title: '加载中...'
		})
		console.log("提交评分", currentInfo.value);

		const res = await apiGetSetupScore({
			classid: currentInfo.value.classid,
			wallId: currentInfo.value._id,
			userScore: userScore.value
		})
		console.log('评分结果', res);
		uni.hideLoading();
		if (res.errCode === 0) {
			uni.showToast({
				title: '评分成功！'
			})
			currentInfo.value.userScore = userScore.value
			uni.setStorageSync("storageClassList", classList.value)
			clickCloseScorePopup()
		}

	}
	// 降低加载网络损耗
	const imgEconomy = () => {
		readImage.value.push(
			(classList.value.length + classIndex.value - 1) % classList.value.length,
			(classList.value.length + classIndex.value) % classList.value.length,
			(classList.value.length + classIndex.value + 1) % classList.value.length
		)
		readImage.value = [...new Set(readImage.value)]
	}
	// 图片下载
	const clickDownLoad = async () => {
		// #ifdef H5
		uni.showModal({
			title: '长按保存壁纸',
			showCancel: false
		})
		// #endif
		// #ifndef H5
		try {
			uni.showLoading({
				title: '下载中...',
				mask: true
			})
			let res = await apiDownLoadWall({
				classid: currentInfo.classid,
				wallId: currentInfo._id
			})
			// if (res.errCode !== 0) throw res;
			uni.getImageInfo({
				src: currentInfo.value.picurl,
				success: (res) => {
					uni.saveImageToPhotosAlbum({
						filePath: res.path,
						success: (res) => {
							console.log('下载成功', res);
						},
						fail: (err) => {
							if (err.errMsg === 'saveImageToPhotosAlbum:fail cancel') {
								uni.showToast({
									title: '保存失败，请重试！',
									icon: 'none'
								})
								return
							}
							uni.showModal({
								title: '提示',
								content: '需要授权保存相册',
								success: (res) => {
									console.log('confrim', res);
									if (res.confirm) {
										uni.openSetting({
											success: (setting) => {
												if (res
													.authSetting[
														'scope.writePhotosAlbum'
													]) {
													uni.showToast({
														title: "授权成功",
														icon: "none"
													})
												} else {
													uni.showToast({
														title: "授权失败",
														icon: "none"
													})
												}
											}
										})
									}
								}
							})

						},
						complete: () => {
							uni.hideLoading()
						}
					})
				}

			})
		} catch (err) {
			console.log('err', err);
			uni.hideLoading()
		}
		// #endif
	}
	onShareAppMessage((res)=>{
		return {
			title:"虾米壁纸",
			path:'/pages/preview/preview?id='+previewId.value+'&type=share'
		}
	})
	onShareTimeline((res)=>{
		return{
			title:"虾米壁纸",
			imageUrl:'/static/avatar/dd.gif',
			query:'id='+previewId.value+'&type=share'
		}
	})
</script>

<style lang="scss">
	.preview {
		swiper {
			height: 100vh;
			width: 100%;
			position: relative;

			swiper-item {
				height: 100%;
				width: 100%;

				image {
					height: 100%;
					width: 100%;
				}
			}
		}

		.mask {
			&>view {
				position: absolute;
				left: 0;
				right: 0;
				width: fit-content;
				margin: auto;
			}

			.goBack {
				left: 30rpx;
				width: 38px;
				height: 38px;
				border-radius: 50%;
				background: rgba(0, 0, 0, 0.1);
				// top: 0;
				margin-left: 0;

				:deep() {
					.uni-icons {
						color: $text-font-color-2 !important;
					}
				}
			}

			.count {
				background-color: rgba(255, 255, 255, 0.3);
				color: $text-font-color-4;
				backdrop-filter: blur(10rpx);
				padding: 8rpx 28rpx;
				border-radius: 40rpx;
				top: 10vh;
				backdrop-filter: blur(10rpx);
			}

			.time {
				color: $text-font-color-4;
				top: calc(10vh + 80rpx);
				font-size: 140rpx;
				line-height: 1em;
				font-weight: 90rpx;
				box-shadow: 0 4rpx rgba(0, 0, 0, 0.3);
			}

			.date {
				color: $text-font-color-4;
				top: calc(10vh + 250rpx);
				line-height: 1em;
			}

			.footer {
				display: flex;
				align-items: center;
				justify-content: space-around;
				background: rgba(255, 255, 255, 0.8);
				bottom: 10vh;
				border-radius: 50rpx;
				width: 65vw;
				height: 120rpx;
				padding: 30rpx 0;
				box-shadow: 0 4rpx 0 rgba(0, 0, 0, 0.1);
				backdrop-filter: blur(20rpx);

				.box {
					display: flex;
					flex-direction: column;
					align-items: center;
					justify-content: center;

					.text {
						font-size: 26rpx;
						color: $text-font-color-2;
					}
				}
			}
		}

		.popupHeader {
			display: flex;
			justify-content: space-between;
			align-items: center;
			color: $text-font-color-2;

		}

		.popup {
			.popupScore {
				background: $background-color-1;
				width: 70vw;
				border-radius: 40rpx;
				height: 300rpx;
				padding: 20rpx;
				overflow: hidden;

				.content {
					width: 100%;
					display: flex;
					align-items: center;
					justify-content: space-between;
					padding: 0 40rpx;
					line-height: 4em;
					font-size: 34rpx;
					color: #ffbf2a;
				}

				.popupFooter {
					display: flex;
					align-items: center;
					justify-content: center;
				}
			}

			.popupInfo {
				background: $background-color-1;
				border-radius: 40rpx 40rpx 0 0;
				overflow: hidden;
				padding: 20rpx;

				scroll-view {
					max-height: 50vh;
				}

				.content {

					// display: flex;
					// flex-direction: column;
					// align-items: center;
					// justify-content: left;
					// padding: 20rpx;
					// line-height: 2em;
					.row {
						display: flex;
						padding: 16rpx 0;
						font-size: 32rpx;
						line-height: 1.7em;

						.label {
							color: $text-font-color-2;
							text-wrap: nowrap;
						}

						.rate {
							display: flex;
							align-items: center;
						}

						.text {
							padding: 0 10rpx;
						}

						.tag {
							display: flex;
							flex-wrap: wrap;

							.tagItem {
								margin: 0 10rpx 10rpx 0;
								background: $background-color-1;
								border: 1px solid $brand-theme-color;
								border-radius: 40rpx;
								font-size: 22rpx;
								box-sizing: border-box;
								padding: 10rpx 30rpx;
								line-height: 1em;
								color: $brand-theme-color;
							}
						}

					}

					.copyright {
						background: $text-font-color-4;
						padding: 12rpx;
						font-size: 24rpx;
						line-height: 1em;
						color: $text-font-color-2;
					}

					.classText {
						color: $brand-theme-color;
					}
				}
			}
		}
	}
</style>