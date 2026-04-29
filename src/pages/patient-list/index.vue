<template>
  <view class="page-container">
    <view class="container animate-up">
      <view class="search-box">
        <wd-icon name="search" size="20px" color="#86909C" />
        <input
          v-model="searchQuery"
          type="text"
          class="search-input"
          placeholder="请输入患者姓名或手机号搜索"
        />
      </view>

      <view v-if="filteredPatients.length > 0" class="patient-list">
        <view
          v-for="p in filteredPatients"
          :key="p.id"
          class="patient-card"
          :class="{ 'is-abnormal': p.statusTag === 'danger' }"
          @click="goToDetail(p.id)"
        >
          <view class="card-left">
            <view class="name-row">
              <text class="name">{{ p.name }}</text>
              <text class="age">{{ p.age }} 岁</text>
            </view>
            <text class="info">联系电话：{{ p.phone }}</text>
            <text class="info">入组日期：{{ p.enrollDate }}</text>
          </view>
          <view class="card-right">
            <wd-tag :type="p.statusTag" custom-class="status-tag">{{ p.status }}</wd-tag>
            <text class="link-text">临床全景 ›</text>
          </view>
        </view>
      </view>

      <view v-else class="empty-state">
        <text>暂无符合条件的患者</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { mockPatients } from '@/mock/data'

const searchQuery = ref('')
const filter = ref('all')

onLoad((options) => {
  if (options && options.filter) {
    filter.value = options.filter
    const titleMap: Record<string, string> = {
      all: '所有患者列表',
      warning: '红黄灯预警患者',
      enrolled: '入组患者列表'
    }
    uni.setNavigationBarTitle({ title: titleMap[filter.value] || '患者列表' })
  }
})

const filteredPatients = computed(() => {
  let list = mockPatients

  if (filter.value === 'warning') {
    list = list.filter(p => p.statusTag === 'danger' || p.statusTag === 'warning')
  }

  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(p => p.name.includes(q) || p.phone.includes(q))
  }

  return list
})

const goToDetail = (id: string) => {
  uni.navigateTo({ url: `/pages/patient-detail/index?id=${id}` })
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
  background: white;
  border-radius: 24rpx;
  height: 88rpx;
  display: flex;
  align-items: center;
  padding: 0 32rpx;
  border: 2rpx solid #F0F2F5;
  margin-bottom: 40rpx;

  .search-input {
    border: none;
    flex: 1;
    outline: none;
    font-size: 28rpx;
    margin-left: 16rpx;
  }
}

.patient-card {
  background: white;
  border-radius: 40rpx;
  padding: 40rpx;
  margin-bottom: 32rpx;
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

.empty-state {
  text-align: center;
  padding: 80rpx 0;
  color: #86909C;
  font-size: 28rpx;
}

.animate-up {
  animation: slideUp 0.5s ease-out forwards;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(40rpx); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
