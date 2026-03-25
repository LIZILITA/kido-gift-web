import http from '@/utils/http.js'

const claimAPI = {
	async claim(claimForm) {
		const token = uni.getStorageSync('TOKEN');
		return http({
			url: '/claim',
			method: 'POST',
			header: {
				'X-Token': token
			},
			data: claimForm
		})
	},
	receiveGift(id) {
		const token = uni.getStorageSync('TOKEN');
		return http({
			url: '/receive',
			method: 'POST',
			header: {
				'X-Token': token
			},
			data: {
				id
			}
		})
	}
}

export default claimAPI