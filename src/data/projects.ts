import type { TestingProject } from '../types';

export const projects: TestingProject[] = [
  {
    id: 'proj-food-heavy-metal',
    category: '食品检测',
    name: '食品重金属含量检测',
    base_price: 680,
    cycle_days: 5,
    description: '适用于粮油、饮料、调味品等食品样品中的铅、镉、汞、砷含量检测。',
    specs: [
      { id: 'A', spec_name: '规格 A - 标准检测', price_multiplier: 1, cycle_modifier: 1 },
      { id: 'B', spec_name: '规格 B - 加急检测', price_multiplier: 1.6, cycle_modifier: 0.6 },
      { id: 'C', spec_name: '规格 C - 高级检测', price_multiplier: 2.1, cycle_modifier: 0.8 },
    ],
  },
  {
    id: 'proj-material-rohs',
    category: '材料检测',
    name: 'RoHS 有害物质筛查',
    base_price: 920,
    cycle_days: 7,
    description: '面向电子电气材料，筛查铅、汞、镉、六价铬及阻燃剂等限制物质。',
    specs: [
      { id: 'A', spec_name: '规格 A - 标准检测', price_multiplier: 1, cycle_modifier: 1 },
      { id: 'B', spec_name: '规格 B - 加急检测', price_multiplier: 1.5, cycle_modifier: 0.7 },
      { id: 'C', spec_name: '规格 C - 高级检测', price_multiplier: 1.9, cycle_modifier: 0.9 },
    ],
  },
  {
    id: 'proj-env-water',
    category: '环境检测',
    name: '工业废水综合指标检测',
    base_price: 1280,
    cycle_days: 6,
    description: '覆盖 COD、氨氮、总磷、总氮、悬浮物等工业废水常见监管指标。',
    specs: [
      { id: 'A', spec_name: '规格 A - 标准检测', price_multiplier: 1, cycle_modifier: 1 },
      { id: 'B', spec_name: '规格 B - 加急检测', price_multiplier: 1.7, cycle_modifier: 0.55 },
      { id: 'C', spec_name: '规格 C - 高级检测', price_multiplier: 2.25, cycle_modifier: 0.85 },
    ],
  },
  {
    id: 'proj-cosmetic-microbe',
    category: '日化检测',
    name: '化妆品微生物限度检测',
    base_price: 760,
    cycle_days: 8,
    description: '检测菌落总数、霉菌和酵母菌、大肠菌群及致病菌等微生物项目。',
    specs: [
      { id: 'A', spec_name: '规格 A - 标准检测', price_multiplier: 1, cycle_modifier: 1 },
      { id: 'B', spec_name: '规格 B - 加急检测', price_multiplier: 1.45, cycle_modifier: 0.7 },
      { id: 'C', spec_name: '规格 C - 高级检测', price_multiplier: 1.8, cycle_modifier: 0.9 },
    ],
  },
  {
    id: 'proj-textile-colorfastness',
    category: '纺织检测',
    name: '纺织品色牢度检测',
    base_price: 540,
    cycle_days: 4,
    description: '支持耐洗、耐摩擦、耐汗渍、耐水等常见色牢度指标检测。',
    specs: [
      { id: 'A', spec_name: '规格 A - 标准检测', price_multiplier: 1, cycle_modifier: 1 },
      { id: 'B', spec_name: '规格 B - 加急检测', price_multiplier: 1.55, cycle_modifier: 0.65 },
      { id: 'C', spec_name: '规格 C - 高级检测', price_multiplier: 2, cycle_modifier: 0.8 },
    ],
  },
  {
    id: 'proj-medical-biocompatibility',
    category: '医疗器械检测',
    name: '医疗器械生物相容性初筛',
    base_price: 3600,
    cycle_days: 14,
    description: '用于医疗器械材料研发阶段的细胞毒性、致敏、刺激等生物相容性初筛。',
    specs: [
      { id: 'A', spec_name: '规格 A - 标准检测', price_multiplier: 1, cycle_modifier: 1 },
      { id: 'B', spec_name: '规格 B - 加急检测', price_multiplier: 1.8, cycle_modifier: 0.65 },
      { id: 'C', spec_name: '规格 C - 高级检测', price_multiplier: 2.4, cycle_modifier: 0.9 },
    ],
  },
];
