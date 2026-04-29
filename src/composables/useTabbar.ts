export interface TabbarItem {
  name: string
  value?: number
  active: boolean
  title: string
  icon: string
  path: string
}

const tabbarItems = ref<TabbarItem[]>([
  { name: 'index', active: true, title: '首页', icon: 'home', path: '/pages/index/index' },
  { name: 'patient-management', active: false, title: '患者管理', icon: 'user-group', path: '/pages/patient-management/index' },
  { name: 'ae-events', active: false, title: '异常事件', icon: 'exclamation-circle', path: '/pages/ae-events/index' },
  { name: 'about', active: false, title: '我的', icon: 'user', path: '/pages/about/index' },
])

export function useTabbar() {
  const tabbarList = computed(() => tabbarItems.value)

  const activeTabbar = computed(() => {
    const item = tabbarItems.value.find(item => item.active)
    return item || tabbarItems.value[0]
  })

  const getTabbarItemValue = (name: string) => {
    const item = tabbarItems.value.find(item => item.name === name)
    return item?.value
  }

  const setTabbarItem = (name: string, value: number) => {
    const tabbarItem = tabbarItems.value.find(item => item.name === name)
    if (tabbarItem) {
      tabbarItem.value = value
    }
  }

  const setTabbarItemActive = (name: string) => {
    tabbarItems.value.forEach((item) => {
      item.active = item.name === name
    })
  }

  return {
    tabbarList,
    activeTabbar,
    getTabbarItemValue,
    setTabbarItem,
    setTabbarItemActive,
  }
}
