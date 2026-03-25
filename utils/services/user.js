import http from '@/utils/http.js'

const userAPI = {
	postLoginWx(code) {
		return http({
			url: '/pub/login',
			method: 'POST',
			data: {
				code
			}
		})
	},
}

export default userAPI