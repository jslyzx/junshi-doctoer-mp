<script setup lang="ts">
import { useTabbar } from '@/composables/useTabbar'

definePage({
  name: 'index',
  layout: 'tabbar',
  style: {
    navigationBarTitleText: '工作台',
    navigationStyle: 'custom',
  },
})

const { setTabbarItemActive } = useTabbar()
const showQR = ref(false)

onShow(() => {
  setTabbarItemActive('index')
})

function goToManagement() {
  uni.switchTab({ url: '/pages/patient-management/index' })
}

function goToStats() {
  uni.navigateTo({ url: '/pages/stats/index' })
}

function goToMessages() {
  uni.navigateTo({ url: '/pages/messages/index' })
}
</script>

<template>
  <view class="page-container">
    <view class="doctor-bg" />

    <view class="container">
      <!-- User Header -->
      <view class="user-header animate-up">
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
          <view class="tag-row">
            <wd-tag custom-class="status-tag" plain>
              三甲医院
            </wd-tag>
            <wd-tag custom-class="status-tag" plain>
              南京鼓楼医院
            </wd-tag>
          </view>
        </view>
      </view>

      <!-- Stats Grid -->
      <view class="stats-grid animate-up">
        <view class="stats-item">
          <text class="stats-value">
            2
          </text>
          <text class="stats-label">
            预警信息
          </text>
        </view>
        <view class="stats-item">
          <text class="stats-value">
            8
          </text>
          <text class="stats-label">
            管理患者
          </text>
        </view>
        <view class="stats-item">
          <text class="stats-value">
            2
          </text>
          <text class="stats-label">
            异常事件
          </text>
        </view>
      </view>

      <!-- Quick Actions -->
      <view class="action-flex animate-up">
        <view class="quick-card bg-peach-light" @click="showQR = true">
          <view class="quick-icon-box bg-orange-solid">
            📷
          </view>
          <text class="quick-text">
            专属二维码
          </text>
          <view class="quick-dot" />
        </view>
        <view class="quick-card bg-green-light" @click="goToManagement">
          <view class="quick-icon-box bg-green-solid">
            👥
          </view>
          <text class="quick-text">
            患者管理
          </text>
          <wd-badge :model-value="3" custom-class="quick-badge" />
        </view>
      </view>

      <!-- Progress Card -->
      <view class="card animate-up">
        <view class="card-header">
          <text class="card-title">
            项目整体进度
          </text>
          <text class="card-more" @click="goToStats">
            详情 ›
          </text>
        </view>
        <wd-progress :percentage="68" color="#0052D9" hide-text custom-class="custom-progress" />
        <view class="progress-desc">
          <text>当前招募: 68/100</text>
          <text>完成率: 68%</text>
        </view>
      </view>

      <!-- Todo List -->
      <view class="card animate-up">
        <view class="card-header">
          <view class="card-title">
            待办事项 <text class="danger-text">
              (1)
            </text>
          </view>
        </view>
        <view class="todo-list">
          <view class="todo-item" @click="goToMessages">
            <view class="priority-dot dot-high" />
            <view class="todo-content">
              <text class="todo-title">
                严重不良事件 (SAE) 待处理
              </text>
              <text class="todo-time">
                患者: 张建国 | 刚刚
              </text>
            </view>
            <wd-icon name="arrow-right" size="16px" color="#86909C" />
          </view>
        </view>
      </view>
    </view>

    <!-- QR Modal -->
    <wd-popup v-model="showQR" position="center" custom-class="qr-popup-wrapper">
      <view class="qr-modal-box">
        <view class="qr-header">
          探索基于基因检测精准治疗慢性冠脉综合征临床效果的真实世界研究
        </view>
        <view class="qr-content-card">
          <text class="dr-name">
            黄晓雅
          </text>
          <text class="dr-info">
            肿瘤科 南京鼓楼医院
          </text>
          <view class="dr-desc">
            简介：南京某医学院专业，2020年取得执业医师资格证，5年来一直从事肿瘤科相关工作...
          </view>
          <view class="qr-divider" />
          <view class="qr-image-placeholder">
            <image src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=https://junshi.com/dr/weiziyuan" mode="aspectFit" />
          </view>
          <text class="qr-tip">
            扫描或长按识别二维码
            进入医生主页
          </text>
        </view>
      </view>
      <view class="close-btn" @click="showQR = false">
        ✕
      </view>
    </wd-popup>
  </view>
</template>

<style lang="scss" scoped>
.page-container {
  width: 100%;
  min-width: 100%;
  box-sizing: border-box;
  background-color: #F5F7FA;
  position: relative;
  overflow-x: hidden;
  padding-bottom: calc(var(--wot-tabbar-height, 50px) + env(safe-area-inset-bottom) + 40rpx);
}

.doctor-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 440rpx;
  background: linear-gradient(180deg, #0052D9 0%, rgba(0, 82, 217, 0) 100%);
  z-index: 0;
}

.container {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  padding: 40rpx 32rpx;
}

.user-header {
  display: flex;
  align-items: center;
  gap: 32rpx;
  margin-top: 60rpx;
  margin-bottom: 48rpx;

  .avatar-wrapper {
    width: 128rpx;
    height: 128rpx;
    border-radius: 50%;
    border: 6rpx solid rgba(255, 255, 255, 0.4);
    overflow: hidden;
    background: white;
  }

  .avatar {
    width: 100%;
    height: 100%;
  }

  .user-info {
    .user-name {
      display: block;
      font-size: 40rpx;
      font-weight: 700;
      color: white;
      margin-bottom: 8rpx;
    }

    .user-title {
      display: block;
      font-size: 26rpx;
      color: rgba(255, 255, 255, 0.8);
      margin-bottom: 12rpx;
    }

    .tag-row {
      display: flex;
      gap: 16rpx;
    }
  }
}

:deep(.status-tag) {
  background: rgba(255, 255, 255, 0.2) !important;
  color: white !important;
  border: none !important;
  font-size: 20rpx !important;
  height: 36rpx !important;
  line-height: 36rpx !important;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24rpx;
  margin-bottom: 40rpx;

  .stats-item {
    background: rgba(255, 255, 255, 0.4);
    backdrop-filter: blur(20rpx);
    border-radius: 32rpx;
    padding: 24rpx;
    text-align: center;

    .stats-value {
      display: block;
      font-size: 40rpx;
      font-weight: 700;
      color: #0052D9;
    }

    .stats-label {
      font-size: 22rpx;
      color: #86909C;
      margin-top: 8rpx;
    }
  }
}

.action-flex {
  display: flex;
  gap: 24rpx;
  margin-bottom: 48rpx;

  .quick-card {
    flex: 1;
    height: 160rpx;
    border-radius: 40rpx;
    display: flex;
    align-items: center;
    padding: 0 24rpx;
    position: relative;

    &.bg-peach-light { background-color: #FFF0E6; }
    &.bg-green-light { background-color: #E8F8E8; }

    .quick-icon-box {
      width: 96rpx;
      height: 96rpx;
      border-radius: 28rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 40rpx;
      margin-right: 24rpx;

      &.bg-orange-solid { background-color: #FF7D58; color: white; }
      &.bg-green-solid { background-color: #34C759; color: white; }
    }

    .quick-text {
      font-size: 30rpx;
      font-weight: 600;
      color: #333;
    }

    .quick-dot {
      position: absolute;
      top: 20rpx;
      right: 20rpx;
      width: 16rpx;
      height: 16rpx;
      background-color: #FF7D58;
      border-radius: 50%;
      opacity: 0.6;
    }

    :deep(.quick-badge) {
      position: absolute;
      top: -10rpx;
      right: -4rpx;
    }
  }
}

.card {
  background: white;
  border-radius: 40rpx;
  padding: 40rpx;
  margin-bottom: 32rpx;
  box-shadow: 0 24rpx 64rpx rgba(0, 0, 0, 0.04);

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24rpx;

    .card-title {
      font-size: 32rpx;
      font-weight: 700;
      color: #1D2129;

      .danger-text {
        color: #D54941;
        font-size: 26rpx;
        margin-left: 8rpx;
      }
    }

    .card-more {
      font-size: 24rpx;
      color: #0052D9;
    }
  }
}

:deep(.custom-progress) {
  margin: 20rpx 0;
}

.progress-desc {
  display: flex;
  justify-content: space-between;
  font-size: 24rpx;
  color: #86909C;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 24rpx;
  padding: 32rpx 0;
  border-bottom: 2rpx solid #F0F2F5;

  &:last-child { border-bottom: none; }

  .priority-dot {
    width: 16rpx;
    height: 16rpx;
    border-radius: 50%;

    &.dot-high {
      background-color: #D54941;
      box-shadow: 0 0 16rpx #D54941;
    }
  }

  .todo-content {
    flex: 1;

    .todo-title {
      display: block;
      font-size: 30rpx;
      font-weight: 600;
      color: #1D2129;
      margin-bottom: 4rpx;
    }

    .todo-time {
      font-size: 24rpx;
      color: #86909C;
    }
  }
}

/* QR Modal Styles */
:deep(.qr-popup-wrapper) {
  background: transparent !important;
  box-shadow: none !important;
}

.qr-modal-box {
  width: 640rpx;
  background: #4A80FF;
  border-radius: 56rpx;
  overflow: hidden;
  box-shadow: 0 60rpx 160rpx rgba(0, 0, 0, 0.4);
}

.qr-header {
  padding: 60rpx 48rpx 40rpx;
  color: white;
  text-align: center;
  font-size: 32rpx;
  line-height: 1.6;
  font-weight: 600;
}

.qr-content-card {
  background: white;
  margin: 0 32rpx 32rpx;
  border-radius: 48rpx;
  position: relative;
  padding: 70rpx 48rpx;
  text-align: center;

  .dr-name {
    display: block;
    font-size: 48rpx;
    font-weight: 700;
    color: #333;
    margin-bottom: 8rpx;
  }

  .dr-info {
    display: block;
    font-size: 26rpx;
    color: #86909C;
  }

  .dr-desc {
    font-size: 22rpx;
    color: #4E5969;
    line-height: 1.8;
    margin-top: 32rpx;
    text-align: left;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .qr-divider {
    border-top: 3rpx dashed #EBEDF0;
    margin: 50rpx -48rpx;
    position: relative;

    &::before, &::after {
      content: '';
      position: absolute;
      top: -24rpx;
      width: 48rpx;
      height: 48rpx;
      border-radius: 50%;
      background: #4A80FF;
    }
    &::before { left: -24rpx; }
    &::after { right: -24rpx; }
  }

  .qr-image-placeholder {
    width: 320rpx;
    height: 320rpx;
    margin: 0 auto;

    image {
      width: 100%;
      height: 100%;
    }
  }

  .qr-tip {
    display: block;
    font-size: 24rpx;
    color: #4E5969;
    margin-top: 24rpx;
    white-space: pre-line;
  }
}

.close-btn {
  margin: 80rpx auto 0;
  width: 108rpx;
  height: 108rpx;
  border-radius: 50%;
  border: 4rpx solid rgba(255, 255, 255, 0.8);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 56rpx;
  background: rgba(0, 0, 0, 0.1);
}

.animate-up {
  animation: slideUp 0.5s ease-out forwards;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(40rpx); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
