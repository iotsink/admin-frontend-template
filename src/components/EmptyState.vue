<template>
  <div class="empty-state">
    <el-icon :size="80" class="empty-icon">
      <component :is="iconComponent" />
    </el-icon>
    <p class="empty-text">{{ text }}</p>
    <slot name="actions"></slot>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { DocumentDelete, Folder, Warning } from '@element-plus/icons-vue'

interface Props {
  type?: 'empty' | 'error' | 'no-data'
  text?: string
}

const props = withDefaults(defineProps<Props>(), {
  type: 'empty',
  text: '暂无数据'
})

const iconComponent = computed(() => {
  const map = {
    empty: Folder,
    error: Warning,
    'no-data': DocumentDelete
  }
  return map[props.type]
})
</script>

<style lang="scss" scoped>
.empty-state {
  padding: 80px 20px;
  text-align: center;

  .empty-icon {
    color: var(--text-disabled);
    margin-bottom: 16px;
  }

  .empty-text {
    color: var(--text-secondary);
    font-size: 16px;
    margin-bottom: 24px;
  }
}
</style>

