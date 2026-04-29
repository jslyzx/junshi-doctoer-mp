<template>
  <view class="page-container">
    <view class="container animate-up">
      <!-- Patient Header Card -->
      <view class="patient-header-card">
        <view class="header-top">
          <view>
            <text class="p-name">{{ patient.name }}</text>
            <text class="p-subject-id">受试者编号: {{ patient.subjectId }}</text>
          </view>
          <wd-tag type="success" custom-class="status-tag-white">已入组</wd-tag>
        </view>
        <view class="header-stats">
          <view class="stat-item">
            <text class="stat-label">年龄</text>
            <text class="stat-value">{{ patient.age }} 岁</text>
          </view>
          <view class="stat-item">
            <text class="stat-label">性别</text>
            <text class="stat-value">{{ patient.gender }}</text>
          </view>
          <view class="stat-item">
            <text class="stat-label">入组天数</text>
            <text class="stat-value">{{ patient.enrollDays }} 天</text>
          </view>
        </view>
      </view>

      <!-- Trend Chart Card -->
      <view class="card">
        <text class="card-title">肿瘤标志物趋势图 (CEA)</text>
        <view class="trend-chart">
          <view v-for="(p, index) in trendData" :key="index" class="trend-point">
            <view class="point-dot" :style="{ bottom: p.value + '%' }"></view>
            <text class="point-label">{{ p.label }}</text>
          </view>
        </view>
        <text class="trend-desc">▲ 趋势说明：患者经首轮给药后，指标呈现显著下降趋势。</text>
      </view>

      <!-- Archive Card -->
      <view class="card">
        <view class="card-header">
          <text class="card-title">建档档案</text>
          <text class="ai-tag">AI 辅助建档</text>
        </view>
        <view class="archive-grid">
          <view v-for="(item, index) in archives" :key="index" class="archive-item" @click="viewArchive(item.name)">
            <text class="archive-icon">{{ item.icon }}</text>
            <view>
              <text class="archive-name">{{ item.name }}</text>
              <text class="archive-status">{{ item.status }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- Timeline Card -->
      <view class="card">
        <text class="card-title">临床事件轴</text>
        <view class="timeline-container">
          <view v-for="item in timeline" :key="item.id" class="timeline-item">
            <view class="timeline-dot" :class="'dot-' + item.type"></view>
            <view class="timeline-content-card" :class="{ 'is-abnormal': item.type === 'danger' }">
              <text class="timeline-date">{{ item.date }}</text>
              <text class="timeline-title">{{ item.title }}</text>
              <text class="timeline-desc">{{ item.content }}</text>
              <wd-button
                v-if="item.type === 'danger'"
                size="small"
                custom-class="node-btn"
                @click="handleAE"
              >
                节点处理
              </wd-button>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { mockPatients, mockTimeline } from '@/mock/data'

const patient = ref(mockPatients[0])
const timeline = ref(mockTimeline)

const trendData = [
  { label: 'D1', value: 80 },
  { label: 'D7', value: 70 },
  { label: 'D14', value: 40 },
  { label: 'D21', value: 45 },
  { label: 'D28', value: 20 },
]

const archives = [
  { name: '身份证', icon: '🪪', status: '已核验 ✓' },
  { name: '诊断证明', icon: '📋', status: '已识别 ✓' },
  { name: '知情同意书', icon: '🖋️', status: '5 页已存 ✓' },
  { name: '历史处方', icon: '💊', status: '已同步' },
]

const viewArchive = (name: string) => {
  uni.showToast({ title: `查看${name}原件`, icon: 'none' })
}

const handleAE = () => {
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

.patient-header-card {
  background: linear-gradient(135deg, #0052D9 0%, #003EB3 100%);
  border-radius: 40rpx;
  padding: 48rpx;
  color: white;
  margin-bottom: 32rpx;
  box-shadow: 0 20rpx 48rpx rgba(0, 82, 217, 0.12);

  .header-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 40rpx;

    .p-name {
      display: block;
      font-size: 44rpx;
      font-weight: 700;
      margin-bottom: 8rpx;
    }

    .p-subject-id {
      font-size: 28rpx;
      opacity: 0.9;
    }
  }

  .header-stats {
    display: flex;
    gap: 48rpx;

    .stat-item {
      .stat-label {
        display: block;
        font-size: 22rpx;
        opacity: 0.7;
        margin-bottom: 8rpx;
      }

      .stat-value {
        font-size: 32rpx;
        font-weight: 600;
      }
    }
  }
}

:deep(.status-tag-white) {
  background: rgba(255, 255, 255, 0.2) !important;
  color: white !important;
  border: none !important;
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
    margin-bottom: 32rpx;
  }

  .card-title {
    font-size: 32rpx;
    font-weight: 700;
    color: #1D2129;
    margin-bottom: 32rpx;
    display: block;
  }

  .ai-tag {
    font-size: 22rpx;
    color: #0052D9;
    font-weight: 600;
  }
}

.trend-chart {
  height: 240rpx;
  display: flex;
  align-items: flex-end;
  gap: 16rpx;
  margin-top: 40rpx;
  padding: 0 20rpx;
  border-bottom: 2rpx solid #E5E6EB;

  .trend-point {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    height: 100%;

    .point-dot {
      width: 16rpx;
      height: 16rpx;
      border-radius: 50%;
      background-color: #0052D9;
      position: absolute;

      &::after {
        content: '';
        position: absolute;
        left: 50%;
        bottom: 16rpx;
        width: 2rpx;
        height: 120rpx;
        background: rgba(0, 82, 217, 0.1);
      }
    }

    .point-label {
      font-size: 18rpx;
      color: #86909C;
      margin-top: auto;
      padding-top: 8rpx;
    }
  }
}

.trend-desc {
  font-size: 22rpx;
  color: #86909C;
  margin-top: 20rpx;
  font-style: italic;
  display: block;
}

.archive-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24rpx;

  .archive-item {
    background-color: rgba(0, 82, 217, 0.08);
    padding: 24rpx;
    border-radius: 24rpx;
    display: flex;
    align-items: center;
    gap: 20rpx;

    .archive-icon {
      font-size: 40rpx;
    }

    .archive-name {
      display: block;
      font-size: 26rpx;
      font-weight: 600;
      color: #1D2129;
    }

    .archive-status {
      font-size: 20rpx;
      color: #2BA471;
    }
  }
}

.timeline-container {
  position: relative;
  padding-left: 60rpx;
  margin-top: 48rpx;

  &::before {
    content: '';
    position: absolute;
    left: 30rpx;
    top: 0;
    bottom: 0;
    width: 4rpx;
    background: #E5E6EB;
  }
}

.timeline-item {
  position: relative;
  margin-bottom: 60rpx;

  &:last-child { margin-bottom: 0; }

  .timeline-dot {
    position: absolute;
    left: -44rpx;
    top: 0;
    width: 32rpx;
    height: 32rpx;
    border-radius: 50%;
    background: white;
    border: 6rpx solid #0052D9;
    z-index: 10;

    &.dot-milestone { border-color: #0052D9; background: #0052D9; }
    &.dot-danger { border-color: #D54941; background: #D54941; }
    &.dot-success { border-color: #2BA471; background: #2BA471; }
    &.dot-primary { border-color: #0052D9; }
  }

  .timeline-content-card {
    background: white;
    border-radius: 32rpx;
    padding: 32rpx;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.02);
    border: 2rpx solid #F0F2F5;

    &.is-abnormal {
      background-color: #FFF2F0;
      border-color: #FFCCC7;
    }

    .timeline-date {
      display: block;
      font-size: 24rpx;
      color: #86909C;
      margin-bottom: 12rpx;
    }

    .timeline-title {
      display: block;
      font-size: 30rpx;
      font-weight: 700;
      color: #1D2129;
      margin-bottom: 8rpx;
    }

    .timeline-desc {
      display: block;
      font-size: 26rpx;
      color: #4E5969;
      line-height: 1.6;
    }

    .node-btn {
      margin-top: 20rpx;
      width: 200rpx;
      height: 64rpx !important;
      font-size: 24rpx !important;
      background-color: #0052D9 !important;
      color: white !important;
      border-radius: 16rpx !important;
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
