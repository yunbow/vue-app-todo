<template>
  <div :class="styles.taskCounter">
    <span :class="styles.count">{{ activeCount }} 個のタスク</span>
    <Button
      variant="secondary"
      @click="onClearCompleted"
    >
      完了したタスクを削除
    </Button>
  </div>
</template>

<script setup lang="ts">
import Button from '../../../../components/Button/Button.vue';
import { TaskCounterProps } from '../../types';
import styles from './TaskCounter.module.css';

defineProps<TaskCounterProps>();
</script>
