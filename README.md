# Kido Gift Web

实务学堂礼物墙小程序前端项目 - 基于 UniApp X 开发的微信小程序/H5 应用。

## 项目概述

Kido Gift Web 是实务学堂礼物心愿单系统的前端应用，用户可以浏览礼物列表、认领礼物、查看礼物进度、发表评论等。项目采用 UniApp X 框架开发，支持编译为微信小程序和 H5。

## 技术栈

- **框架**: [UniApp X](https://uniapp.dcloud.net.cn/) (Vue 3 + TypeScript)
- **UI 组件库**: [uview-plus](https://uiadmin.net/uview-plus/)
- **状态管理**: 本地存储 (uni.getStorageSync)
- **HTTP 客户端**: uni.request (封装拦截器)
- **微信 SDK**: weixin-js-sdk / jweixin-module

## 项目结构

```
kido-gift-web/
├── pages/                    # 页面目录
│   ├── index/               # 首页 - 礼物墙
│   │   └── index.uvue       # 礼物列表、轮播图、动态
│   ├── gift/                # 礼物相关页面
│   │   ├── detail.uvue      # 礼物详情、认领、评论
│   │   ├── add.uvue         # 添加礼物
│   │   └── update.uvue      # 编辑礼物
│   └── list/                # 列表页面
│       └── claim.uvue       # 我的认领列表
├── common/                   # 公共资源
│   └── style/
│       └── common-style.scss # 全局样式
├── utils/                    # 工具函数
│   ├── http.js              # HTTP 请求封装
│   ├── login.js             # 微信登录
│   ├── share.js             # 微信分享
│   └── services/            # API 服务层
│       ├── index.js         # 首页服务
│       ├── gift.js          # 礼物服务
│       ├── claim.js         # 认领服务
│       ├── comment.js       # 评论服务
│       └── user.js          # 用户服务
├── uni_modules/             # UniApp 插件市场组件
│   ├── uview-plus/          # UI 组件库
│   ├── uni-icons/           # 图标组件
│   └── ...                  # 其他组件
├── static/                  # 静态资源
├── App.uvue                 # 应用入口
├── pages.json               # 页面配置
├── manifest.json            # 应用配置
├── uni.scss                 # 全局 SCSS 变量
└── package.json             # 依赖配置
```

## 页面说明

### 1. 首页 (pages/index/index)
- 轮播图展示
- 礼物列表（瀑布流布局）
- 认领动态
- 浮动按钮（联系学堂）

### 2. 礼物详情 (pages/gift/detail)
- 礼物信息展示
- 认领弹窗（填写信息）
- 礼物进度追踪
- 评论区
- 分享功能

### 3. 添加/编辑礼物 (pages/gift/add, update)
- 礼物信息表单
- 图片上传
- "帮我付"链接

### 4. 我的认领 (pages/list/claim)
- 已认领礼物列表
- 认领状态追踪

## 核心功能

### 礼物系统
- ✅ 浏览礼物列表
- ✅ 礼物详情查看
- ✅ 礼物认领（填写联系信息）
- ✅ 礼物进度追踪（已赠送 → 运输中 → 已签收）
- ✅ 添加/编辑礼物（管理员）

### 用户系统
- ✅ 微信授权登录
- ✅ 自动获取用户信息
- ✅ Token 持久化存储

### 评论系统
- ✅ 发表评论
- ✅ 评论列表
- ✅ 评论图片

### 分享功能
- ✅ 微信分享配置
- ✅ 自定义分享标题/描述/图片

## API 接口

项目对接后端服务 `https://gift.kidolab.club/api`，主要接口包括：

### 用户相关
- `POST /pub/login` - 微信登录

### 礼物相关
- `GET /pub/gift/simple` - 礼物列表
- `GET /gift/detail` - 礼物详情
- `GET /gift/progress` - 礼物进度
- `POST /gift` - 创建礼物
- `PUT /gift/update` - 更新礼物
- `PUT /gift/delete` - 删除礼物

### 认领相关
- `POST /claim` - 认领礼物
- `POST /receive` - 确认接收
- `GET /pub/claim/list` - 认领列表

### 评论相关
- `GET /pub/comment/list` - 评论列表
- `POST /comment` - 发表评论

### 其他
- `GET /pub/dynamic/list` - 动态列表
- `GET /pub/share/config` - 微信分享配置
- `POST /pub/upload/cover` - 上传封面

## 快速开始

### 环境要求
- [HBuilderX](https://www.dcloud.io/hbuilderx.html) 3.7+
- 微信开发者工具（小程序调试）
- Node.js 14+

### 安装依赖
```bash
npm install
```

### 配置说明

#### 1. 修改后端 API 地址
编辑 `utils/http.js`：
```javascript
const BASE_URL = {
    public: 'https://your-api-domain.com/api', // 你的后端地址
}
```

#### 2. 配置微信小程序 AppID
编辑 `manifest.json`：
```json
"mp-weixin": {
    "appid": "your-app-id",
    "setting": {
        "urlCheck": false
    }
}
```

#### 3. 配置微信登录 AppID
编辑 `utils/login.js`：
```javascript
let appid = 'your-wx-app-id'
```

### 运行项目

#### H5 版本
1. 在 HBuilderX 中点击 "运行" → "运行到浏览器"
2. 选择 Chrome 或其他浏览器

#### 微信小程序
1. 在 HBuilderX 中点击 "运行" → "运行到小程序模拟器" → "微信开发者工具"
2. 确保已安装微信开发者工具并登录

#### 真机调试
1. 在 HBuilderX 中点击 "运行" → "运行到手机或模拟器"
2. 使用 uni-app 调试器 App 扫码运行

## 开发指南

### 添加新页面
1. 在 `pages` 目录下创建新文件夹和 `.uvue` 文件
2. 在 `pages.json` 中注册页面：
```json
{
    "path": "pages/newpage/index",
    "style": {
        "navigationBarTitleText": "新页面"
    }
}
```

### 添加新 API
1. 在 `utils/services/` 下创建或修改服务文件
2. 使用封装好的 `http` 方法：
```javascript
import http from '@/utils/http.js'

export default {
    newAPI(data) {
        return http({
            url: '/new/api',
            method: 'POST',
            data
        })
    }
}
```

### 使用 UI 组件
项目使用 uview-plus 组件库，直接在模板中使用：
```vue
<template>
    <up-button type="primary" @click="handleClick">按钮</up-button>
    <up-popup :show="show" mode="center">
        <!-- 弹窗内容 -->
    </up-popup>
</template>
```

## 构建发布

### 构建 H5
1. 在 HBuilderX 中点击 "发行" → "网站-PC Web 或手机 H5"
2. 构建完成后，文件在 `unpackage/dist/build/h5` 目录

### 构建微信小程序
1. 在 HBuilderX 中点击 "发行" → "小程序-微信"
2. 在微信开发者工具中上传代码
3. 登录微信公众平台提交审核

## 注意事项

1. **微信授权**: 微信登录需要在微信公众平台配置授权回调域名
2. **HTTPS**: 生产环境必须使用 HTTPS
3. **图片域名**: 在微信公众平台配置图片下载域名白名单
4. **分享功能**: 微信分享需要在 JS 接口安全域名配置

## 相关项目

- [kido-gift-server](https://github.com/LIZILITA/kido-gift-server) - 后端服务 (Go + Beego)

## 许可证

[MIT License](LICENSE)

## 联系方式

如有问题或建议，欢迎提交 Issue 或 Pull Request。
