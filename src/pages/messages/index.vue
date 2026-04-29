<script setup lang="ts">
import { ref } from 'vue'
import { mockMessages } from '@/mock/data'

definePage({
  name: 'messages',
  style: {
    navigationBarTitleText: '消息中心',
  },
})

const messages = ref(mockMessages)

function readAll() {
  messages.value.forEach(m => m.unread = false)
  uni.showToast({ title: '已全部标记为已读', icon: 'success' })
}

function handleMsg(msg: any) {
  msg.unread = false
  if (msg.title.includes('不良事件')) {
    uni.navigateTo({ url: '/pages/ae-handler/index' })
  }
  else if (msg.title.includes('患者入组')) {
    uni.navigateTo({ url: '/pages/patient-detail/index' })
  }
}
</script>

<template>
  <view class="page-container">
    <view class="doctor-bg" />

    <view class="animate-up container">
      <view class="action-bar">
        <text class="msg-count">
          共 5 条新消息
        </text>
        <text class="read-all" @click="readAll">
          全部已读
        </text>
      </view>

      <view class="msg-list">
        <view
          v-for="msg in messages"
          :key="msg.id"
          class="msg-card"
          @click="handleMsg(msg)"
        >
          <view v-if="msg.unread" class="unread-dot" />
          <view class="icon-box" :style="{ backgroundColor: msg.bgColor, color: msg.color }">
            {{ msg.type }}
          </view>
          <view class="msg-content">
            <text class="msg-title">
              {{ msg.title }}
            </text>
            <view class="msg-desc" v-html="msg.desc" />
            <text class="msg-time">
              {{ msg.time }}
            </text>
          </view>
        </view>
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
  position: relative;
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

.action-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32rpx;
  padding: 0 8rpx;

  .msg-count {
    font-size: 26rpx;
    color: rgba(255, 255, 255, 0.8);
  }

  .read-all {
    font-size: 26rpx;
    color: white;
    font-weight: 600;
  }
}

.msg-card {
  display: flex;
  padding: 36rpx;
  position: relative;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20rpx);
  border: 2rpx solid rgba(255, 255, 255, 0.4);
  border-radius: 40rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.02);

  &:active { transform: scale(0.98); }

  .unread-dot {
    position: absolute;
    top: 36rpx;
    right: 36rpx;
    width: 16rpx;
    height: 16rpx;
    background-color: #D54941;
    border-radius: 50%;
  }

  .icon-box {
    width: 88rpx;
    height: 88rpx;
    border-radius: 24rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 40rpx;
    margin-right: 28rpx;
    flex-shrink: 0;
  }

  .msg-content {
    flex: 1;

    .msg-title {
      display: block;
      font-weight: 700;
      color: #1D2129;
      font-size: 30rpx;
      margin-bottom: 8rpx;
    }

    .msg-desc {
      font-size: 26rpx;
      color: #4E5969;
      line-height: 1.4;
    }

    .msg-time {
      display: block;
      font-size: 22rpx;
      color: #86909C;
      margin-top: 12rpx;
    }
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
