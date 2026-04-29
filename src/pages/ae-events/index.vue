<template>
  <view class="page-container">
    <view class="container animate-up">
      <view class="search-box">
        <text class="search-icon">🔍</text>
        <input
          v-model="searchQuery"
          type="text"
          class="search-input"
          placeholder="请输入患者姓名搜索"
        />
      </view>

      <view class="event-list">
        <view
          v-for="event in filteredEvents"
          :key="event.id"
          class="event-card"
        >
          <view class="event-meta">
            <view class="event-title-row">
              <view class="event-tag" :style="{ backgroundColor: event.dot }"></view>
              <text class="event-title">{{ event.type }}</text>
            </view>
            <text class="event-patient">患者：{{ event.patient }}</text>
            <text class="event-desc">描述：{{ event.desc }}</text>
          </view>

          <view class="event-actions">
            <text class="event-time">{{ event.time }}</text>
            <view class="handle-btn" @click="goToProcess(event)">去处理</view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTabbar } from '@/composables/useTabbar'

definePage({
  name: 'ae-events',
  layout: 'tabbar',
  style: {
    navigationBarTitleText: '异常事件',
  },
})

const { setTabbarItemActive } = useTabbar()
const searchQuery = ref('')

const events = ref([
  {
    id: 'ae-report',
    type: 'AE 上报',
    patient: '张建军',
    desc: '发生 2 级皮疹，伴瘙痒',
    time: '10:24',
    dot: '#D54941',
  },
  {
    id: 'service-abnormal',
    type: '服务异常',
    patient: '赵刚',
    desc: '患者反馋漏服一次试验药物',
    time: '昨天',
    dot: '#FF9F43',
  },
])

onShow(() => {
  setTabbarItemActive('ae-events')
})

const filteredEvents = computed(() => {
  const keyword = searchQuery.value.trim().toLowerCase()
  if (!keyword) return events.value

  return events.value.filter((item) => {
    return [item.type, item.patient, item.desc]
      .some((value) => value.toLowerCase().includes(keyword))
  })
})

const goToProcess = (event: any) => {
  uni.navigateTo({ url: '/pages/ae-handler/index' })
}
</script>

<style lang="scss" scoped>
.page-container {
  width: 100%;
  min-width: 100%;
  box-sizing: border-box;
  min-height: 100vh;
  background-color: #F5F7FA;
}

.container {
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  padding: 40rpx 32rpx;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 16rpx;
  background: white;
  border-radius: 32rpx;
  padding: 0 28rpx;
  height: 88rpx;
  margin-bottom: 32rpx;
  box-shadow: 0 8rpx 24rpx rgba(0, 82, 217, 0.08);
}

.search-icon {
  font-size: 30rpx;
}

.search-input {
  border: none;
  outline: none;
  flex: 1;
  font-size: 28rpx;
  color: #1D2129;
}

.event-list {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.event-card {
  display: flex;
  justify-content: space-between;
  background: white;
  border-radius: 40rpx;
  padding: 32rpx;
  box-shadow: 0 12rpx 40rpx rgba(0, 50, 115, 0.06);
  border: 1rpx solid rgba(0, 0, 0, 0.03);
}

.event-meta {
  flex: 1;
}

.event-title-row {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-bottom: 16rpx;
}

.event-tag {
  width: 16rpx;
  height: 16rpx;
  border-radius: 50%;
}

.event-title {
  font-size: 32rpx;
  font-weight: 700;
  color: #1D2129;
}

.event-patient,
.event-desc {
  display: block;
  font-size: 26rpx;
  color: #4E5969;
  line-height: 1.6;
}

.event-patient {
  margin-bottom: 10rpx;
}

.event-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: space-between;
  gap: 18rpx;
}

.event-time {
  font-size: 24rpx;
  color: #86909C;
}

.handle-btn {
  min-width: 160rpx;
  border-radius: 36rpx;
  background-color: #0052D9;
  color: white;
  text-align: center;
  line-height: 72rpx;
  font-size: 26rpx;
  padding: 0 24rpx;
}

.animate-up {
  animation: slideUp 0.5s ease-out forwards;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(40rpx); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
