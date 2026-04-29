<script setup lang="ts">
onLaunch(() => {})
</script>

<style lang="scss">
@use '@wot-ui/ui/styles/theme/index.scss' as *;

html, body, #app, .page-wraper {
  margin: 0;
  padding: 0;
  width: 100%;
  min-width: 100%;
  box-sizing: border-box;
}

.page-wraper {
  min-height: calc(100vh - var(--window-top));
  background: var(--wot-filled-content);
}

.animate-up {
  animation: slideUp 0.5s ease-out forwards;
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
