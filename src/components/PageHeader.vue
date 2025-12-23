<template>
  <div class="page-header">
    <div class="header-left">
      <el-icon v-if="showBack" class="back-icon" @click="handleBack">
        <ArrowLeft />
      </el-icon>
      <div class="header-title">
        <h2>{{ title }}</h2>
        <p v-if="subtitle" class="subtitle">{{ subtitle }}</p>
      </div>
    </div>
    <div class="header-right">
      <slot name="actions"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ArrowLeft } from '@element-plus/icons-vue'

interface Props {
  title: string
  subtitle?: string
  showBack?: boolean
}

defineProps<Props>()

const router = useRouter()

function handleBack() {
  router.back()
}
</script>

<style lang="scss" scoped>
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-lg);
  padding: var(--spacing-lg);
  background: var(--bg-card);
  border-radius: var(--border-radius-lg);
  border: 1px solid var(--border-color);

  .header-left {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);

    .back-icon {
      font-size: 24px;
      cursor: pointer;
      color: var(--text-secondary);
      transition: color 0.3s;

      &:hover {
        color: var(--tech-blue);
      }
    }

    .header-title {
      h2 {
        margin: 0;
        font-size: 24px;
        font-weight: 600;
        color: var(--text-primary);
      }

      .subtitle {
        margin: 4px 0 0;
        font-size: 14px;
        color: var(--text-secondary);
      }
    }
  }

  .header-right {
    display: flex;
    gap: var(--spacing-sm);
  }
}
</style>

