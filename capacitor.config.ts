import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.xiaozhangbu.app',
  appName: '小账簿',
  webDir: 'dist',
  bundledWebRuntime: false,
  android: { backgroundColor: '#fbfaf6' }
};

export default config;
