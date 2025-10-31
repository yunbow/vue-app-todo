<template>
  <div :class="styles.filterButtons">
    <Button
      v-for="{ key, label } in filters"
      :key="key"
      :variant="currentFilter === key ? 'primary' : 'secondary'"
      @click="() => onFilterChange(key)"
    >
      {{ label }}
    </Button>
  </div>
</template>

<script setup lang="ts">
import Button from '../../../../components/Button/Button.vue';
import { FilterButtonsProps, FilterType } from '../../types';
import styles from './FilterButtons.module.css';

defineProps<FilterButtonsProps>();

const filters: { key: FilterType; label: string }[] = [
  { key: 'all', label: 'すべて' },
  { key: 'active', label: '未完了' },
  { key: 'completed', label: '完了済み' },
];
</script>
