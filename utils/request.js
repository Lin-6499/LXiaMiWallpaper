
const BASE_URL = 'https://tea.qingnian8.com/api/bizhi'
const KEY = 'linweiyang'
export const request = (config={}) => {
	let {
		url,
		header={
			'access-key': KEY
		},
		method='GET',
		data={}
	} = config
	url =  BASE_URL + url
	return new Promise((resolve,reject)=>{
		uni.request({
			url,
			header,
			method,
			data,
			success:(res)=>{
				if(res.data.errCode === 0){
					console.log('返回成功',res);
					resolve(res.data)
				}
				else if(res.data.errCode === 400){
					uni.showModal({
						title:'错误提示！',
						content:res.data.errMsg,
						showCancel:false
					})
					reject(res.data)
				}else{
					uni.showToast({
						title:res.data.errMsg,
						icon:'none'
					})
					reject(res.data)
				}
			},
			fail:(res)=>{
				reject(res.data)
			}
		})
	})
	
}