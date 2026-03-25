import http from '@/utils/http.js'

const indexAPI = {
	getGiftList(page_num, page_size, filter, user_id) {
		return http({
			url: '/pub/gift/simple',
			method: 'GET',
			data: {
				page_num,
				page_size,
				filter,
				user_id,
			}
		})
	},
	getClaimList(page_num, page_size) {
		return http({
			url: '/pub/claim/list',
			method: 'GET',
			data: {
				page_num,
				page_size,
			}
		})
	},
	getDynamicList(page_num, page_size, filter, user_id) {
		return http({
			url: '/pub/dynamic/list',
			method: 'GET',
			data: {
				page_num,
				page_size,
				filter,
				user_id,
			}
		})
	}
}

export default indexAPI