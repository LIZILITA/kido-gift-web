import http from '@/utils/http.js'

const giftAPI = {
	getGiftDetail(id) {
		const token = uni.getStorageSync('TOKEN');
		return http({
			url: '/gift/detail',
			method: 'GET',
			header: {
				'X-Token': token
			},
			data: {
				id
			}
		})
	},
	getGiftProgress(gift_id) {
		const token = uni.getStorageSync('TOKEN');
		return http({
			url: '/gift/progress',
			method: 'GET',
			header: {
				'X-Token': token
			},
			data: {
				gift_id
			}
		})
	},
	addGift(gift) {
		const token = uni.getStorageSync('TOKEN');
		return http({
			url: '/gift',
			method: 'POST',
			header: {
				'X-Token': token
			},
			data: gift
		})
	},
	updateGift(id, gift) {
		const token = uni.getStorageSync('TOKEN');
		return http({
			url: '/gift/update',
			method: 'PUT',
			header: {
				'X-Token': token
			},
			data: gift
		})
	},
	deleteGift(id) {
		const token = uni.getStorageSync('TOKEN');
		return http({
			url: '/gift/delete',
			method: 'PUT',
			header: {
				'X-Token': token
			},
			data: {
				id
			}
		})
	}
}

export default giftAPI