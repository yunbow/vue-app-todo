<template>
  <button
    :class="buttonClass"
    :disabled="disabled"
    @click="handleClick"
  >
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { ButtonProps } from '../../types';
import styles from './Button.module.css';

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'primary',
  disabled: false,
});

const emit = defineEmits<{
  click: [];
}>();

const buttonClass = computed(() => {
  return [styles.button, styles[props.variant]].filter(Boolean).join(' ');
});

const handleClick = () => {
  emit('click');
};
</script>
