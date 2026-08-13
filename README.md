# 小账簿

移动端优先的中文个人记账 App，使用 React、TypeScript、Vite 和 Capacitor 构建。

## 功能

- 手机号或邮箱模拟登录
- 本地账单新增、删除和筛选
- 月度收支、消费趋势与分类分析
- 月预算设置和 CSV 数据导出
- `localStorage` 本地持久化
- Android APK 封装

## 本地开发

```bash
pnpm install
pnpm dev
```

生产构建：

```bash
pnpm build
```

## Android

安装 Capacitor Android 依赖并准备好 JDK 21 与 Android SDK 后：

```bash
pnpm build
pnpm exec cap sync android
cd android
gradlew assembleDebug
```
