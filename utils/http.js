// 服务器 base url
const BASE_URL = {
	public: 'https://gift.kidolab.club/api', //正式服
	//public: 'https://dev-gift.kidolab.club/api', //测试服
}

// 封装拦截器
const httpInterceptor = {
	// 拦截前触发
	invoke(options) { // 如果地址不完整，需要拼接
		if (!options.url.startsWith('https')) {
			options.url = BASE_URL.public + options.url;
		}
		// 设置请求超时为10秒
		options.timeout = 10000;
		//添加 token 请求头标识
		const token = uni.getStorageSync('TOKEN')
		if (token) {
			options.header = {
				'X-Token': token
			}
		}
	}
}

// 拦截 request 请求
uni.addInterceptor('request', httpInterceptor);

// 封装 request 请求
const http = (options) => {
	return new Promise((resolve, reject) => {
		uni.request({
			...options,
			// 响应成功的情况
			success(res) {
				if (res.data.code >= 20000 && res.data.code < 30000) {
					// 获取数据成功，调用 resolve
					// 提取核心数据
					resolve(res.data);
				} else {
					// 其它错误，根据后端返回的错误信息提示
					// 通用错误，调用 reject
					uni.showToast({
						icon: 'none',
						title: res.data.message || '请求错误'
					});

					reject(res);
				}
			},

			// 响应失败的情况
			fail(err) {
				// 网络错误，调用 reject
				uni.showToast({
					icon: 'none',
					title: '网络错误'
				});

				reject(err);
			}
		})
	})
}

export default http