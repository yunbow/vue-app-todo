<template>
  <div :class="styles.taskForm">
    <Input
      v-model="taskText"
      placeholder="新しいタスクを入力..."
      @keypress="handleKeyPress"
    />
    <Button @click="handleSubmit">
      追加
    </Button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Button from '../../../../components/Button/Button.vue';
import Input from '../../../../components/Input/Input.vue';
import { TaskFormProps } from '../../types';
import styles from './TaskForm.module.css';

const props = defineProps<TaskFormProps>();

const taskText = ref('');

const handleSubmit = () => {
  const trimmedText = taskText.value.trim();
  if (trimmedText !== '') {
    props.onAddTask(trimmedText);
    taskText.value = '';
  }
};

const handleKeyPress = (key: string) => {
  if (key === 'Enter') {
    handleSubmit();
  }
};
</script>
