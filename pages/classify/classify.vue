<template>
	<view class="classLayout pageBackground">
		<custom-nav-bar title="分类"></custom-nav-bar>
		<view class="classitem">
			<theme-item v-for="item in classifyList" :key="item._id" :item="item"></theme-item>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue';
import { apiGetClassify } from '../../api/apis';

const classifyList = ref([])
const getClassify = async() => {
	let res = await apiGetClassify({
		pageSize:15
	})
	classifyList.value = res.data
}
getClassify()
</script>

<style lang="scss">
	.classLayout {
		.classitem {
			padding: 30rpx;
			display: grid;
			gap: 15rpx;
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>