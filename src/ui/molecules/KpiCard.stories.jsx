import { KpiCard } from './KpiCard';

export default {
  title: 'Molecules/KpiCard',
  component: KpiCard,
  argTypes: {
    title: { control: 'text' },
    value: { control: 'text' },
    change: { control: 'text' },
    isPositive: { control: 'boolean' },
  },
};

export const Positive = {
  args: {
    title: 'Країн знайдено',
    value: '186',
    change: 'За фільтрами',
    isPositive: true,
  },
};

export const Negative = {
  args: {
    title: 'Сумарний ВВП',
    value: '$119.57 T',
    change: '-2.5%',
    isPositive: false,
  },
};

export const WithoutChange = {
  args: {
    title: 'Сер. тривалість життя',
    value: '73.4 років',
  },
};