<script lang="ts" setup>
const router = useRouter()
const { activeTabbar, getTabbarItemValue, setTabbarItemActive, tabbarList } = useTabbar()

function handleTabbarChange({ value }: { value: string }) {
  const target = tabbarList.value.find(item => item.name === value)
  if (target) {
    setTabbarItemActive(value)
    uni.switchTab({
      url: target.path,
      fail: (err) => {
        console.error('switchTab failed:', err)
        // Fallback for H5 only
        // #ifdef H5
        uni.navigateTo({ url: target.path })
        // #endif
      }
    })
  }
}

onMounted(() => {
  // #ifdef APP-PLUS
  uni.hideTabBar()
  // #endif
})
</script>

<script lang="ts">
export default {
  options: {
    addGlobalClass: true,
    virtualHost: true,
    styleIsolation: 'shared',
  },
}
</script>

<template>
  <view class="layout-wrapper">
    <view class="content-wrapper">
      <slot />
    </view>
    <wd-tabbar
      :model-value="activeTabbar.name"
      bordered
      safe-area-inset-bottom
      fixed
      @change="handleTabbarChange"
    >
      <wd-tabbar-item
        v-for="(item, index) in tabbarList"
        :key="index"
        :name="item.name"
        :value="getTabbarItemValue(item.name)"
        :title="item.title"
        :icon="item.icon"
      />
    </wd-tabbar>
  </view>
</template>

<style lang="scss" scoped>
.layout-wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.content-wrapper {
  flex: 1;
}
</style>
