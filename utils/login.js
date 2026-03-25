import http from '@/utils/http.js';
import userAPI from '@/utils/services/user.js'

const loginAPI = {
	//用户登录
	async login() {
		//获取code
		this.getWeChatCode();
		let code = this.getUrlCode('code');
		if (code) { //根据code登录
			const res = await userAPI.postLoginWx(code);
			//将获取到的 token 与用户 id 进行本地缓存
			uni.setStorageSync('TOKEN', res.data.token);
			uni.setStorageSync('USER_ID', res.data.user_id);
			uni.setStorageSync("NICK_NAME", res.data.nick_name);
			uni.setStorageSync("IS_ADMIN", res.data.is_admin);
			//通过获取 token 来判断用户是否登录成功
			if (uni.getStorageSync('TOKEN')) {
				uni.showToast({
					icon: 'success',
					title: '登录成功'
				});
			}
		}
	},
	//方法:用来提取code
	getUrlCode(name) {
		return decodeURIComponent((new RegExp('[?|&]' + name + '=' + '([^&;]+?)(&|#|;|$)').exec(location.href) || [,
				''
			])[1]
			.replace(/\+/g, '%20')) || null
	},
	getWeChatCode() {
		let windowLocation = window.location.href.replace(/\?.*?#/, '#');
		let local = encodeURIComponent(windowLocation); //获取当前页面地址作为回调地址
		let appid = 'wx2efab443582c38ef'

		//通过微信官方接口获取code之后，会重新刷新设置的回调地址【redirect_uri】
		window.location.href =
			"https://open.weixin.qq.com/connect/oauth2/authorize?appid=" +
			appid +
			"&redirect_uri=" +
			local +
			"&response_type=code&scope=snsapi_userinfo&state=1#wechat_redirect";
	},
	async getwxjsConfig(url) {
		return http({
			url: '/pub/share/config',
			method: 'GET',
			data: {
				url
			}
		})
	},
}

export default loginAPI