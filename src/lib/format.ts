export const formatCurrency = (value: number) =>
  new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    maximumFractionDigits: 0,
  }).format(value);

export const formatCycle = (value: number) => `${Math.max(1, Math.ceil(value))} 个工作日`;
