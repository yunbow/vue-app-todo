import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import Input from '../components/Input/Input.vue';

const meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    placeholder: {
      control: 'text',
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    modelValue: '',
    placeholder: 'Enter text...',
  },
  render: (args) => ({
    components: { Input },
    setup() {
      const value = ref('');
      return { args, value };
    },
    template: '<Input v-bind="args" v-model="value" />',
  }),
};

export const WithValue: Story = {
  args: {
    modelValue: 'Sample text',
    placeholder: 'Enter text...',
  },
  render: (args) => ({
    components: { Input },
    setup() {
      const value = ref('Sample text');
      return { args, value };
    },
    template: '<Input v-bind="args" v-model="value" />',
  }),
};
