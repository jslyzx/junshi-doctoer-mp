<template>
  <view class="login-container">
    <view class="login-bg"></view>
    
    <view class="login-logo animate-up">
      <view class="logo-icon">🏥</view>
      <view class="logo-text">君实生物 | 临床端</view>
    </view>

    <view class="login-card animate-up">
      <view class="welcome-section">
        <text class="title">欢迎回来</text>
        <text class="subtitle">请输入手机号进入您的临床管理后台</text>
      </view>

      <view class="form-section">
        <wd-input
          v-model="phone"
          type="tel"
          placeholder="请输入手机号"
          no-border
          custom-class="custom-input"
        />
        
        <view class="code-row">
          <wd-input
            v-model="code"
            type="number"
            placeholder="验证码"
            no-border
            custom-class="custom-input flex-1"
          />
          <wd-button
            size="small"
            plain
            custom-class="code-btn"
            @click="sendCode"
          >
            获取验证码
          </wd-button>
        </view>

        <wd-button
          block
          size="large"
          custom-class="login-btn"
          @click="handleLogin"
        >
          立即登录
        </wd-button>
      </view>

      <view class="test-account-tip">
        <text>测试账号说明：</text>
        <text class="tip-item">尾号 888 -> 医生端入口</text>
        <text class="tip-item">尾号 999 -> 项目专员入口</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
definePage({
  name: 'login',
  style: {
    navigationBarTitleText: '登录',
    navigationStyle: 'custom',
  },
})

const phone = ref('')
const code = ref('')

const sendCode = () => {
  uni.showToast({ title: '验证码已发送', icon: 'success' })
}

const handleLogin = () => {
  if (!phone.value) {
    uni.showToast({ title: '请输入手机号', icon: 'none' })
    return
  }
  uni.showLoading({ title: '登录中...' })
  setTimeout(() => {
    uni.hideLoading()
    uni.reLaunch({ url: '/pages/index/index' })
  }, 1000)
}
</script>

<style lang="scss" scoped>
.login-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
  background: linear-gradient(135deg, #0052D9 0%, #002B80 100%);
}

.login-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.login-logo {
  position: relative;
  z-index: 1;
  text-align: center;
  padding: 120rpx 0 60rpx;
  flex-shrink: 0;
  
  .logo-icon {
    font-size: 96rpx;
    margin-bottom: 20rpx;
  }
  
  .logo-text {
    color: white;
    font-size: 40rpx;
    font-weight: 300;
    letter-spacing: 4rpx;
  }
}

.login-card {
  position: relative;
  z-index: 1;
  background: white;
  border-radius: 64rpx 64rpx 0 0;
  padding: 80rpx 60rpx;
  flex: 1;
  display: flex;
  flex-direction: column;
  box-shadow: 0 -20rpx 60rpx rgba(0, 0, 0, 0.1);
}

.welcome-section {
  margin-bottom: 64rpx;
  
  .title {
    display: block;
    font-size: 48rpx;
    font-weight: 700;
    color: #1D2129;
    margin-bottom: 8rpx;
  }
  
  .subtitle {
    font-size: 28rpx;
    color: #86909C;
  }
}

.form-section {
  .code-row {
    display: flex;
    gap: 24rpx;
    margin: 48rpx 0 80rpx;
    align-items: center;
  }
}

:deep(.custom-input) {
  background-color: #F2F3F5 !important;
  border-radius: 32rpx !important;
  height: 112rpx !important;
  padding: 0 40rpx !important;
  
  .wd-input__inner {
    font-size: 32rpx !important;
  }
}

.flex-1 {
  flex: 1;
}

.code-btn {
  width: 240rpx;
  height: 80rpx !important;
  border-radius: 32rpx !important;
  color: #0052D9 !important;
  border-color: #E6F0FF !important;
  background-color: #E6F0FF !important;
  font-weight: 600;
  font-size: 28rpx !important;
}

.login-btn {
  height: 104rpx !important;
  border-radius: 32rpx !important;
  background: linear-gradient(135deg, #0052D9 0%, #003EB3 100%) !important;
  font-size: 32rpx !important;
  font-weight: 600;
  box-shadow: 0 24rpx 48rpx rgba(0, 82, 217, 0.2);
}

.test-account-tip {
  margin-top: 48rpx;
  text-align: center;
  font-size: 26rpx;
  color: #86909C;
  
  .tip-item {
    display: block;
    margin-top: 8rpx;
    color: #0052D9;
  }
}

.animate-up {
  animation: slideUp 0.6s ease-out forwards;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(40rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
