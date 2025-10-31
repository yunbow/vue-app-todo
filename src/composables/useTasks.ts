import { ref, computed, onMounted } from 'vue';
import { Task, FilterType } from '../features/todos/types';

export const useTasks = () => {
  const tasks = ref<Task[]>([]);
  const currentFilter = ref<FilterType>('all');

  onMounted(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      const parsedTasks = JSON.parse(savedTasks).map((task: any) => ({
        ...task,
        createdAt: new Date(task.createdAt),
      }));
      tasks.value = parsedTasks;
    }
  });

  const saveTasks = (updatedTasks: Task[]) => {
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
    tasks.value = updatedTasks;
  };

  const addTask = (text: string) => {
    const newTask: Task = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: new Date(),
    };
    const updatedTasks = [...tasks.value, newTask];
    saveTasks(updatedTasks);
  };

  const toggleTask = (id: number) => {
    const updatedTasks = tasks.value.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks(updatedTasks);
  };

  const deleteTask = (id: number) => {
    const updatedTasks = tasks.value.filter(task => task.id !== id);
    saveTasks(updatedTasks);
  };

  const clearCompleted = () => {
    const updatedTasks = tasks.value.filter(task => !task.completed);
    saveTasks(updatedTasks);
  };

  const filteredTasks = computed(() => {
    return tasks.value
      .filter(task => {
        if (currentFilter.value === 'active') return !task.completed;
        if (currentFilter.value === 'completed') return task.completed;
        return true;
      })
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  });

  const activeTaskCount = computed(() => {
    return tasks.value.filter(task => !task.completed).length;
  });

  const setCurrentFilter = (filter: FilterType) => {
    currentFilter.value = filter;
  };

  return {
    tasks: filteredTasks,
    currentFilter,
    activeTaskCount,
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    setCurrentFilter,
  };
};
