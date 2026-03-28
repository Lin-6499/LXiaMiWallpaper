<template>
	<view class="common-title">
		<view class="name">
			<slot name="name">
				
			</slot>
		</view>
		<view class="custom">
			<slot name="custom">
				
			</slot>
		</view>
	</view>
</template>

<script setup>
	
	
</script>

<style lang="scss">
.common-title{
	padding: 0 30rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	.name{
		font-size: 36rpx;
		font-weight: 500;
	}

}
	
</style>