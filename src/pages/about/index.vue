<script setup lang="ts">
import { useTabbar } from '@/composables/useTabbar'

definePage({
  name: 'about',
  layout: 'tabbar',
  style: {
    navigationBarTitleText: '个人中心',
  },
})

const { setTabbarItemActive } = useTabbar()

onShow(() => {
  setTabbarItemActive('about')
})

function goToMessages() {
  uni.navigateTo({ url: '/pages/messages/index' })
}

function handleLogout() {
  uni.showModal({
    title: '提示',
    content: '确定要退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        uni.reLaunch({ url: '/pages/login/index' })
      }
    },
  })
}
</script>

<template>
  <view class="page-container">
    <view class="animate-up container">
      <!-- User Info Card -->
      <view class="card user-card">
        <view class="avatar-wrapper">
          <image src="/static/logo.svg" class="avatar" />
        </view>
        <view class="user-info">
          <text class="user-name">
            黄晓雅
          </text>
          <text class="user-title">
            主治医师 | 肿瘤科
          </text>
        </view>
      </view>

      <!-- Menu Card -->
      <view class="card menu-card">
        <wd-cell-group border>
          <wd-cell title="消息中心" is-link @click="goToMessages">
            <template #value>
              <wd-badge :model-value="5" />
            </template>
          </wd-cell>
          <wd-cell title="设置" is-link />
          <wd-cell title="关于我们" is-link />
        </wd-cell-group>
      </view>

      <!-- Logout Card -->
      <view class="card logout-card" @click="handleLogout">
        <text class="logout-text">
          退出登录
        </text>
      </view>
    </view>
  </view>
</template>

<style lang="scss" scoped>
.page-container {
  width: 100%;
  min-width: 100%;
  box-sizing: border-box;
  min-height: 100vh;
  background-color: #F5F7FA;
  padding-bottom: calc(var(--wot-tabbar-height, 50px) + env(safe-area-inset-bottom) + 40rpx);
}

.header {
  background-color: white;
  height: 120rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 2rpx solid #F0F2F5;

  .header-title {
    font-size: 36rpx;
    font-weight: 700;
    color: #1D2129;
  }
}

.container {
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  padding: 40rpx 32rpx;
}

.card {
  background: white;
  border-radius: 40rpx;
  padding: 40rpx;
  margin-bottom: 32rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.02);
}

.user-card {
  display: flex;
  align-items: center;
  gap: 32rpx;

  .avatar-wrapper {
    width: 120rpx;
    height: 120rpx;
    border-radius: 50%;
    overflow: hidden;
    background-color: #F2F3F5;

    .avatar {
      width: 100%;
      height: 100%;
    }
  }

  .user-info {
    .user-name {
      display: block;
      font-size: 36rpx;
      font-weight: 700;
      color: #1D2129;
      margin-bottom: 8rpx;
    }

    .user-title {
      font-size: 26rpx;
      color: #86909C;
    }
  }
}

.menu-card {
  padding: 0;
  overflow: hidden;

  :deep(.wd-cell) {
    padding: 32rpx 40rpx !important;
  }
}

.logout-card {
  display: flex;
  justify-content: center;
  align-items: center;

  .logout-text {
    font-size: 30rpx;
    font-weight: 600;
    color: #D54941;
  }
}

.animate-up {
  animation: slideUp 0.5s ease-out forwards;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(40rpx); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
