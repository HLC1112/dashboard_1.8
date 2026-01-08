# U6_assets 目录结构说明

## 目录用途
按页面和组件归集静态资源（图片、图标、字体等），确保资源管理清晰、易维护。

## 目录结构规范

```
U6_assets/
├── P_0/                    # P_0 页面资源
│   ├── P_0_C_1/           # P_0_C_1 组件专用资源
│   │   ├── images/
│   │   ├── icons/
│   │   └── fonts/
│   ├── P_0_C_2/           # P_0_C_2 组件专用资源
│   └── common/            # P_0 页面公共资源
├── P_5/                    # P_5 页面资源
│   ├── P_5_C_1/
│   ├── P_5_C_2/
│   └── common/
└── common/                 # 全局公共资源
    ├── images/
    ├── icons/
    └── fonts/
```

## 使用规范

### 1. 资源存放规则
- **组件专用资源**: 存放在对应组件目录下 (如 `U6_assets/P_5/P_5_C_1/`)
- **页面公共资源**: 存放在页面 common 目录下 (如 `U6_assets/P_5/common/`)
- **全局公共资源**: 存放在根 common 目录下 (如 `U6_assets/common/`)

### 2. 引用方式
在组件的 `_U6_assets.ts` 文件中引用资源:

```typescript
// U2_components/P_5/P_5_C_1/P_5_C_1_U6_assets.ts
export const assets = {
  logo: '/U6_assets/P_5/P_5_C_1/images/logo.png',
  icon: '/U6_assets/P_5/P_5_C_1/icons/user.svg',
};
```

### 3. 迁移现有资源
如果项目中已有 `static/` 目录，需要按以下步骤迁移:

1. 确定资源属于哪个页面/组件
2. 移动到对应的 U6_assets 子目录
3. 更新组件中的引用路径
4. 删除旧的 static 目录引用

## 示例

### 组件资源引用
```vue
<!-- P_5_C_1.vue -->
<template>
  <img :src="assets.logo" alt="Logo">
</template>

<script setup>
import { assets } from './P_5_C_1_U6_assets';
</script>
```

### assets 文件定义
```typescript
// P_5_C_1_U6_assets.ts
export const assets = {
  // 组件专用资源
  logo: '/U6_assets/P_5/P_5_C_1/images/logo.png',
  
  // 页面公共资源
  background: '/U6_assets/P_5/common/images/bg.jpg',
  
  // 全局公共资源
  appLogo: '/U6_assets/common/images/app-logo.png',
};
```

## 注意事项

1. **命名规范**: 资源文件使用小写字母和连字符 (如 `user-avatar.png`)
2. **大小限制**: 大型资源建议使用 CDN，本地仅存储小型必需资源
3. **格式选择**: 
   - 图标优先使用 SVG
   - 照片使用 WebP/JPEG
   - 透明图使用 PNG/WebP
4. **版本管理**: 资源更新时考虑添加版本号避免缓存问题
