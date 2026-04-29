<script setup lang="ts">
import { useTabbar } from '@/composables/useTabbar'
import { mockPatients } from '@/mock/data'

definePage({
  name: 'patient-management',
  layout: 'tabbar',
  style: {
    navigationBarTitleText: '患者管理',
  },
})

const { setTabbarItemActive } = useTabbar()
const patients = ref(mockPatients)

onShow(() => {
  setTabbarItemActive('patient-management')
})

function goToList(filter: string) {
  uni.navigateTo({ url: `/pages/patient-list/index?filter=${filter}` })
}

function goToAE() {
  uni.navigateTo({ url: '/pages/ae-handler/index' })
}

function goToStats() {
  uni.navigateTo({ url: '/pages/stats/index' })
}

function goToDetail(id: string) {
  uni.navigateTo({ url: `/pages/patient-detail/index?id=${id}` })
}
</script>

<template>
  <view class="page-container">
    <view class="animate-up container">
      <!-- Action Grid -->
      <view class="action-grid">
        <view class="action-item" @click="goToList('all')">
          <view class="icon-box bg-blue-solid">
            📋
          </view>
          <text class="action-label">
            所有患者
          </text>
        </view>
        <view class="action-item" @click="goToList('warning')">
          <view class="icon-box bg-orange-solid">
            🚦
          </view>
          <text class="action-label">
            红黄灯患者
          </text>
        </view>
        <view class="action-item" @click="goToAE">
          <view class="icon-box bg-purple-solid">
            ⚠️
          </view>
          <text class="action-label">
            异常事件
          </text>
        </view>
        <view class="action-item" @click="goToStats">
          <view class="icon-box bg-green-solid">
            📊
          </view>
          <text class="action-label">
            数据统计
          </text>
        </view>
      </view>

      <!-- Recent Patients Section -->
      <view class="section-header">
        <text class="section-title">
          近期患者列表
        </text>
        <text class="section-more" @click="goToList('all')">
          查看全部 ›
        </text>
      </view>

      <view class="patient-list">
        <view
          v-for="p in patients"
          :key="p.id"
          class="patient-card"
          :class="{ 'is-abnormal': p.statusTag === 'danger' }"
          @click="goToDetail(p.id)"
        >
          <view class="card-left">
            <view class="name-row">
              <text class="name">
                {{ p.name }}
              </text>
              <text class="age">
                {{ p.age }} 岁
              </text>
            </view>
            <text class="info">
              联系电话：{{ p.phone }}
            </text>
            <text class="info">
              入组日期：{{ p.enrollDate }}
            </text>
          </view>
          <view class="card-right">
            <wd-tag :type="p.statusTag" custom-class="status-tag">
              {{ p.status }}
            </wd-tag>
            <text class="link-text">
              临床全景 ›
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

.action-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24rpx;
  margin-bottom: 64rpx;

  .action-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16rpx;

    .icon-box {
      width: 112rpx;
      height: 112rpx;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 48rpx;
      color: white;

      &.bg-blue-solid { background-color: #5B8FF9; }
      &.bg-orange-solid { background-color: #FF7D58; }
      &.bg-purple-solid { background-color: #7367F0; }
      &.bg-green-solid { background-color: #34C759; }
    }

    .action-label {
      font-size: 24rpx;
      color: #4E5969;
    }
  }
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32rpx;

  .section-title {
    font-size: 32rpx;
    font-weight: 700;
    color: #1D2129;
  }

  .section-more {
    font-size: 24rpx;
    color: #0052D9;
  }
}

.patient-card {
  background: white;
  border-radius: 40rpx;
  padding: 40rpx;
  margin-bottom: 28rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.02);
  border: 2rpx solid #F0F2F5;

  &.is-abnormal {
    border-color: rgba(245, 108, 108, 0.3);
    background-color: rgba(245, 108, 108, 0.02);
  }

  .card-left {
    flex: 1;

    .name-row {
      display: flex;
      align-items: center;
      gap: 16rpx;
      margin-bottom: 16rpx;

      .name {
        font-size: 36rpx;
        font-weight: 700;
        color: #1D2129;
      }

      .age {
        font-size: 26rpx;
        color: #4E5969;
      }
    }

    .info {
      display: block;
      font-size: 26rpx;
      color: #86909C;
      margin-top: 8rpx;
    }
  }

  .card-right {
    text-align: right;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 20rpx;

    .link-text {
      font-size: 24rpx;
      color: #0052D9;
      font-weight: 600;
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
