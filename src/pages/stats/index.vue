<template>
  <view class="page-container">
    <view class="container animate-up">
      <!-- Summary Grid -->
      <view class="stats-grid">
        <view class="stats-item">
          <text class="stats-value">154</text>
          <text class="stats-label">累计入组</text>
        </view>
        <view class="stats-item">
          <text class="stats-value">80.3%</text>
          <text class="stats-label">随访完成率</text>
        </view>
        <view class="stats-item">
          <text class="stats-value">4.8%</text>
          <text class="stats-label">脱落率</text>
        </view>
      </view>

      <!-- Bar Chart Card -->
      <view class="card">
        <view class="card-header">
          <text class="card-title">患者状态分布</text>
          <text class="unit">单位：人</text>
        </view>

        <view class="chart-bar-container">
          <view v-for="(item, index) in barData" :key="index" class="bar-wrapper">
            <text class="bar-value">{{ item.value }}</text>
            <view class="bar" :style="{ height: item.height + '%', backgroundColor: item.color }"></view>
            <text class="bar-label">{{ item.label }}</text>
          </view>
        </view>

        <view class="divider"></view>

        <view class="footer-stats">
          <view class="footer-item">
            <text class="val primary">125</text>
            <text class="lbl">活跃患者</text>
          </view>
          <view class="v-divider"></view>
          <view class="footer-item">
            <text class="val warning">29</text>
            <text class="lbl">今日新增</text>
          </view>
          <view class="v-divider"></view>
          <view class="footer-item">
            <text class="val info">94.2%</text>
            <text class="lbl">依从指数</text>
          </view>
        </view>
      </view>

      <!-- Donut Chart Card -->
      <view class="card">
        <text class="card-title">随访阶段完成率</text>
        <view class="donut-section">
          <view class="donut-wrapper">
            <view class="donut-circle">
              <text class="donut-val">80.5%</text>
            </view>
          </view>
          <view class="donut-legend">
            <view class="legend-item">
              <view class="dot primary"></view>
              <text>已完成随访: 124人</text>
            </view>
            <view class="legend-item">
              <view class="dot gray"></view>
              <text>进行中/逾期: 30人</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
const barData = [
  { label: '入组', value: 154, height: 100, color: '#0052D9' },
  { label: '出组', value: 32, height: 25, color: '#86909C' },
  { label: '用药中', value: 98, height: 75, color: '#2BA471' },
  { label: '减量', value: 15, height: 15, color: '#FF9F43' },
  { label: '调整', value: 24, height: 20, color: '#7367F0' },
  { label: '停药', value: 11, height: 10, color: '#4E5969' },
  { label: '红灯', value: 5, height: 8, color: '#D54941' },
  { label: '黄灯', value: 18, height: 16, color: '#E37318' },
]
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

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24rpx;
  margin-bottom: 40rpx;

  .stats-item {
    background: white;
    border-radius: 32rpx;
    padding: 32rpx 20rpx;
    text-align: center;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.02);

    .stats-value {
      display: block;
      font-size: 36rpx;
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

.card {
  background: white;
  border-radius: 40rpx;
  padding: 40rpx;
  margin-bottom: 32rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.02);

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 40rpx;
  }

  .card-title {
    font-size: 30rpx;
    font-weight: 700;
    color: #1D2129;
  }

  .unit {
    font-size: 22rpx;
    color: #86909C;
  }
}

.chart-bar-container {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  height: 320rpx;
  padding: 40rpx 10rpx;
  background: rgba(0, 0, 0, 0.02);
  border-radius: 24rpx;

  .bar-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex: 1;

    .bar-value {
      font-size: 20rpx;
      color: #4E5969;
      margin-bottom: 8rpx;
    }

    .bar {
      width: 40rpx;
      border-radius: 12rpx 12rpx 0 0;
      min-height: 8rpx;
    }

    .bar-label {
      font-size: 18rpx;
      color: #86909C;
      margin-top: 16rpx;
      white-space: nowrap;
    }
  }
}

.divider {
  height: 2rpx;
  background-color: #F0F2F5;
  margin: 48rpx 0 32rpx;
}

.footer-stats {
  display: flex;
  justify-content: space-around;
  text-align: center;

  .footer-item {
    .val {
      display: block;
      font-size: 32rpx;
      font-weight: 700;

      &.primary { color: #0052D9; }
      &.warning { color: #E37318; }
      &.info { color: #0052D9; }
    }

    .lbl {
      font-size: 20rpx;
      color: #86909C;
      margin-top: 4rpx;
    }
  }

  .v-divider {
    width: 2rpx;
    background-color: #F0F2F5;
  }
}

.donut-section {
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin-top: 40rpx;
}

.donut-wrapper {
  width: 280rpx;
  height: 280rpx;
  position: relative;
  border-radius: 50%;
  background: conic-gradient(#0052D9 0% 80.5%, #E5E6EB 80.5% 100%);
  display: flex;
  align-items: center;
  justify-content: center;

  .donut-circle {
    width: 200rpx;
    height: 200rpx;
    background: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;

    .donut-val {
      font-size: 40rpx;
      font-weight: 700;
      color: #0052D9;
    }
  }
}

.donut-legend {
  .legend-item {
    display: flex;
    align-items: center;
    gap: 16rpx;
    margin-bottom: 16rpx;
    font-size: 26rpx;
    color: #4E5969;

    .dot {
      width: 20rpx;
      height: 20rpx;
      border-radius: 50%;

      &.primary { background-color: #0052D9; }
      &.gray { background-color: #E5E6EB; }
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
