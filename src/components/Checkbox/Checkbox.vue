<template>
  <input
    type="checkbox"
    :checked="modelValue"
    :class="styles.checkbox"
    @change="handleChange"
  />
</template>

<script setup lang="ts">
import { CheckboxProps } from '../../types';
import styles from './Checkbox.module.css';

defineProps<CheckboxProps>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
}>();

const handleChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  emit('update:modelValue', target.checked);
};
</script>
