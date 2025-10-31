<template>
  <input
    type="text"
    :value="modelValue"
    :placeholder="placeholder"
    :class="styles.input"
    @input="handleInput"
    @keydown="handleKeyDown"
  />
</template>

<script setup lang="ts">
import { InputProps } from '../../types';
import styles from './Input.module.css';

withDefaults(defineProps<InputProps>(), {
  placeholder: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  keypress: [key: string];
}>();

const handleInput = (e: Event) => {
  const target = e.target as HTMLInputElement;
  emit('update:modelValue', target.value);
};

const handleKeyDown = (e: KeyboardEvent) => {
  emit('keypress', e.key);
};
</script>
