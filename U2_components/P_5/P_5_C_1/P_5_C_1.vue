<template>
  <div :style="componentStyle">
    <div :style="brandStyle">
      Admin System
    </div>

    <div :style="menuContainerStyle">
      <div 
        v-for="item in menuItems" 
        :key="item.key"
        :style="[menuItemStyle, activeMenu === item.key ? activeMenuItemStyle : {}]"
        @click="handleMenuClick(item.key)"
      >
        {{ item.label }}
      </div>
    </div>

    <div :style="rightSectionStyle">
      <div :style="userInfoStyle" @click="handleLogout">
        <span :style="userNameStyle">{{ userData.name || 'User' }}</span>
        <img 
          :src="userData.avatar || defaultAvatar" 
          :style="avatarStyle" 
          alt="User Avatar"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useControl } from './P_5_C_1_control';
import { useComponentStyles } from './P_5_C_1_inside_UI';
import { useMenuUtils } from './P_5_C_1_inside_utils';
import { P_5_C_1_U6_assets } from './P_5_C_1_U6_assets';

// 使用控制逻辑（现在从 store 获取数据）
const { userData, activeMenu, handleLogout, handleMenuClick } = useControl();

// 使用组件样式（解包 computed 值）
const { 
  componentStyle, 
  brandStyle, 
  menuContainerStyle, 
  menuItemStyle, 
  activeMenuItemStyle,
  rightSectionStyle,
  userInfoStyle,
  userNameStyle,
  avatarStyle 
} = useComponentStyles({ 
  userInfo: userData.value,     // 使用 .value 解包 ComputedRef
  activeMenu: activeMenu.value  // 使用 .value 解包 ComputedRef
});

// 获取菜单项
const { menuItems } = useMenuUtils();

// 默认头像
const defaultAvatar = P_5_C_1_U6_assets.defaultAvatar;
</script>