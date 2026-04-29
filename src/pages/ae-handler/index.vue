<script setup lang="ts">
const grades = ['1 级 (轻度)', '2 级 (中度)', '3 级 (重度)', '4 级 (危及生命)', '5 级 (死亡相关)']
const relations = ['无关', '可能无关', '可能相关', '肯定相关']
const actions = ['无需特殊处理', '针对性给药', '试验药减量', '暂停给药']

const activeGrade = ref(1)
const activeRelation = ref(2)
const activeAction = ref(0)
const remark = ref('')

function handleSubmit() {
  uni.showModal({
    title: '确认提交',
    content: '处理结果将上报至项目系统，该 AE 将进入“随访监控”状态。',
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '处理成功', icon: 'success' })
        setTimeout(() => {
          uni.navigateBack()
        }, 1500)
      }
    },
  })
}
</script>

<template>
  <view class="page-container">
    <view class="animate-up container">
      <!-- Event Summary -->
      <view class="card summary-card">
        <text class="summary-info">
          上报患者：沈传浩 (JS-2024-001)
        </text>
        <text class="summary-title">
          不良事件：2 级皮疹 (瘙痒)
        </text>
        <text class="summary-date">
          发生日期：2024-04-18
        </text>
      </view>

      <!-- Processing Form -->
      <view class="card form-card">
        <view class="form-item">
          <text class="form-label">
            1. 不良事件等级 (CTCAE 5.0)
          </text>
          <view class="pill-group">
            <view
              v-for="(item, index) in grades"
              :key="index"
              class="pill"
              :class="{ active: activeGrade === index }"
              @click="activeGrade = index"
            >
              {{ item }}
            </view>
          </view>
        </view>

        <view class="form-item">
          <text class="form-label">
            2. 与试验药物相关性
          </text>
          <view class="pill-group">
            <view
              v-for="(item, index) in relations"
              :key="index"
              class="pill"
              :class="{ active: activeRelation === index }"
              @click="activeRelation = index"
            >
              {{ item }}
            </view>
          </view>
        </view>

        <view class="form-item">
          <text class="form-label">
            3. 处理意见与总结
          </text>
          <view class="pill-group">
            <view
              v-for="(item, index) in actions"
              :key="index"
              class="pill"
              :class="{ active: activeAction === index }"
              @click="activeAction = index"
            >
              {{ item }}
            </view>
          </view>
        </view>

        <view class="form-item">
          <wd-textarea
            v-model="remark"
            placeholder="如有额外说明请补充..."
            custom-class="custom-textarea"
          />
        </view>
      </view>

      <wd-button
        block
        size="large"
        custom-class="submit-btn"
        @click="handleSubmit"
      >
        提交处理决定
      </wd-button>
      <text class="footer-tip">
        提交后将同步至项目专员端进行备案
      </text>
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

.summary-card {
  border-left: 10rpx solid #D54941;

  .summary-info {
    display: block;
    font-size: 26rpx;
    color: #86909C;
    margin-bottom: 16rpx;
  }

  .summary-title {
    display: block;
    font-size: 36rpx;
    font-weight: 700;
    color: #D54941;
    margin-bottom: 16rpx;
  }

  .summary-date {
    display: block;
    font-size: 28rpx;
    color: #4E5969;
  }
}

.form-item {
  margin-bottom: 48rpx;

  &:last-child { margin-bottom: 0; }

  .form-label {
    display: block;
    font-size: 30rpx;
    font-weight: 600;
    color: #1D2129;
    margin-bottom: 24rpx;
  }
}

.pill-group {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;

  .pill {
    padding: 20rpx 32rpx;
    border-radius: 24rpx;
    background-color: #F2F3F5;
    font-size: 28rpx;
    color: #4E5969;
    border: 3rpx solid transparent;
    transition: all 0.2s;

    &.active {
      background-color: #E6F0FF;
      color: #0052D9;
      border-color: #0052D9;
      font-weight: 600;
    }
  }
}

:deep(.custom-textarea) {
  background-color: #F2F3F5 !important;
  border-radius: 24rpx !important;
  padding: 24rpx !important;

  .wd-textarea__inner {
    font-size: 28rpx !important;
  }
}

.submit-btn {
  margin-top: 60rpx;
  height: 104rpx !important;
  border-radius: 32rpx !important;
  background: linear-gradient(135deg, #0052D9 0%, #003EB3 100%) !important;
  font-size: 32rpx !important;
  font-weight: 600;
  box-shadow: 0 24rpx 48rpx rgba(0, 82, 217, 0.2);
}

.footer-tip {
  display: block;
  text-align: center;
  font-size: 24rpx;
  color: #86909C;
  margin-top: 32rpx;
}

.animate-up {
  animation: slideUp 0.5s ease-out forwards;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(40rpx); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
