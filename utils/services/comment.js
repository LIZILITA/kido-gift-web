import http from '@/utils/http.js'

const commentAPI = {
	getComment(gift_id, page_num, page_size) {
		return http({
			url: '/pub/comment/list',
			method: 'GET',
			data: {
				gift_id,
				page_num,
				page_size,
			}
		})
	},
	async comment(gift_id, content, image_url) {
		const token = uni.getStorageSync('TOKEN');
		return http({
			url: '/comment',
			method: 'POST',
			header: {
				'X-Token': token
			},
			data: {
				gift_id,
				content,
				image_url,
			}
		})
	}
}
export default commentAPI