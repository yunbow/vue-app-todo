<template>
  <div :class="styles.container">
    <h1 :class="styles.title">To-Doリスト</h1>

    <TaskForm :onAddTask="addTask" />

    <FilterButtons
      :currentFilter="currentFilter"
      :onFilterChange="setCurrentFilter"
    />

    <ul :class="styles.taskList">
      <li v-if="tasks.length === 0" :class="styles.emptyMessage">
        タスクがありません
      </li>
      <TaskItem
        v-else
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        :onToggle="toggleTask"
        :onDelete="deleteTask"
      />
    </ul>

    <TaskCounter
      :activeCount="activeTaskCount"
      :onClearCompleted="clearCompleted"
    />
  </div>
</template>

<script setup lang="ts">
import TaskForm from '../components/TaskForm/TaskForm.vue';
import FilterButtons from '../components/FilterButtons/FilterButtons.vue';
import TaskItem from '../components/TaskItem/TaskItem.vue';
import TaskCounter from '../components/TaskCounter/TaskCounter.vue';
import { useTasks } from '../../../composables/useTasks';
import styles from './TodoApp.module.css';

const {
  tasks,
  currentFilter,
  activeTaskCount,
  addTask,
  toggleTask,
  deleteTask,
  clearCompleted,
  setCurrentFilter,
} = useTasks();
</script>
