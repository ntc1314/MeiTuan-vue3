# 美团点评本地生活平台 Vue3 项目

这是一个基于 Vue3 的“美团点评”本地生活平台项目，可用于《Vue应用开发实验》期末作业，也可以作为前端面试项目进行讲解。项目不依赖真实后端，使用本地数据 + Pinia + localStorage 模拟完整业务闭环。

## 技术栈

- Vue3 Composition API
- Vite
- Vue Router
- Pinia
- localStorage 本地持久化
- 组件化 CSS 移动端布局

## 对标真实美团点评的业务

真实的美团点评核心不是普通电商，而是本地生活服务平台。本项目按这个方向设计：

- 外卖：附近商家、配送时间、配送费、配送中订单。
- 到店团购：套餐券、代金券、到店核销、过期自动退。
- 大众点评：商户评分、评价、榜单、地址、收藏。
- 酒旅电影：酒店预订、景点门票、电影选座购票。
- 即时零售：闪购、生鲜超市、快速配送。
- 个人中心：订单、待使用、待评价、优惠券、地址管理、售后入口。

## 已实现功能

### 首页

- 城市定位和搜索框
- 轮播风格推荐位
- 10 个业务频道入口
- 神券中心、津贴联盟、黑珍珠指南、必吃榜入口
- 点评高分榜和附近推荐

### 分类页

- 路由参数驱动分类筛选
- 关键词搜索
- 销量、评分、价格、距离排序
- 商品卡片复用

### 商家详情页

- 商户封面、评分、销量、距离、地址
- 套餐券信息
- 用户评价列表
- 发布模拟评价
- 收藏/取消收藏
- 加入券包、立即购买

### 券包/购物车

- 加入购物车
- 数量加减
- 单选、全选
- 清空购物车
- 总价计算
- 跳转确认订单

### 确认订单

- 默认地址展示
- 订单商品明细
- 备注和支付方式
- 平台优惠、服务费、实付款计算
- 提交订单后自动进入订单详情

### 订单中心

- 全部、待付款、待使用、配送中、待评价、退款售后筛选
- 订单详情页
- 模拟配送完成、核销、评价、订单完成状态流转

### 个人中心

- 会员资料
- 待使用、收藏、优惠券统计
- 我的收藏列表
- 地址管理入口
- 常用服务入口

### 持久化

以下数据会保存到 localStorage，刷新页面不会丢失：

- 购物车
- 订单
- 地址
- 收藏
- 用户评价
- 用户资料

## 项目结构

```text
src
├─ components        公共组件
│  ├─ EmptyState.vue
│  ├─ PageHeader.vue
│  ├─ ProductCard.vue
│  ├─ SearchBox.vue
│  ├─ SortBar.vue
│  ├─ TabBar.vue
│  └─ ToastHost.vue
├─ router            Vue Router 路由配置
├─ stores            Pinia 状态管理
│  ├─ cart.js
│  ├─ orders.js
│  ├─ ui.js
│  └─ user.js
├─ utils             工具函数
├─ views             页面视图
│  ├─ HomeView.vue
│  ├─ CategoryView.vue
│  ├─ MerchantDetailView.vue
│  ├─ CartView.vue
│  ├─ CheckoutView.vue
│  ├─ OrdersView.vue
│  ├─ OrderDetailView.vue
│  ├─ AddressView.vue
│  └─ ProfileView.vue
├─ App.vue
├─ data.js
├─ main.js
└─ styles.css
```

## 设计思路

- 采用 Vue Router 组织多页面业务流，页面职责与跳转关系清晰。
- 使用 Pinia 按 cart / orders / user / ui 拆分状态，避免单一 store 臃肿。
- 通过 localStorage 封装持久化层，刷新后保留购物车、订单、地址与收藏。
- 以「商家详情 → 加入券包 → 确认订单 → 订单详情 → 评价完成」串联核心业务闭环。

## 运行方式

```bash
npm install
npm run dev
```

如果浏览器显示 404，通常是旧的 Vite 服务占用了 5174 端口。可以关闭旧进程后重新运行：

```powershell
netstat -ano | Select-String ":5174"
Stop-Process -Id 进程号 -Force
npm run dev
```

## 打包方式

```bash
npm run build
```

构建产物位于 `dist` 目录。


效果图：<img width="792" height="1369" alt="image" src="https://github.com/user-attachments/assets/75620ca2-800b-497f-920d-376278076755" />

<img width="792" height="1325" alt="image" src="https://github.com/user-attachments/assets/6e9b0cae-4ddd-46fc-83ff-f81979246bc8" />

<img width="792" height="1287" alt="image" src="https://github.com/user-attachments/assets/21962804-b33f-4735-9290-5233a0fef70b" />

<img width="792" height="1325" alt="image" src="https://github.com/user-attachments/assets/92066bbf-f7d2-4f3a-99aa-58749fc345fe" />

<img width="579" height="1226" alt="image" src="https://github.com/user-attachments/assets/18299653-325a-402c-84b2-f751dc32230e" />
