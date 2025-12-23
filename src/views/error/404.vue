<template>
  <div class="error-page tech-theme">
    <div class="error-content">
      <h1 class="gradient-text">404</h1>
      <p>页面未找到</p>
      <el-button type="primary" @click="$router.push('/')">返回首页</el-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.error-page {
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;

  .error-content {
    text-align: center;

    h1 {
      font-size: 120px;
      font-weight: 700;
      margin-bottom: 24px;
    }

    p {
      font-size: 24px;
      color: var(--text-secondary);
      margin-bottom: 32px;
    }
  }
}
</style>

