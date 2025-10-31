<template>
  <li :class="[styles.taskItem, task.completed ? styles.completed : '']">
    <Checkbox
      :modelValue="task.completed"
      @update:modelValue="handleToggle"
    />
    <span :class="styles.taskText">{{ task.text }}</span>
    <Button
      variant="danger"
      @click="handleDelete"
    >
      削除
    </Button>
  </li>
</template>

<script setup lang="ts">
import Button from '../../../../components/Button/Button.vue';
import Checkbox from '../../../../components/Checkbox/Checkbox.vue';
import { TaskItemProps } from '../../types';
import styles from './TaskItem.module.css';

const props = defineProps<TaskItemProps>();

const handleToggle = () => {
  props.onToggle(props.task.id);
};

const handleDelete = () => {
  props.onDelete(props.task.id);
};
</script>
