const shenzhouCars = [
  {
    id: 'sz-1',
    platform: '神州租车',
    brand: '大众',
    model: '朗逸',
    type: '经济型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 159,
    deposit: 3000,
    insurance: {
      basic: { name: '基本保险', price: 40, coverage: '车辆损失险、第三者责任险(20万)' },
      enhanced: { name: '尊享保险', price: 80, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['蓝牙', '倒车雷达', '空调']
  },
  {
    id: 'sz-2',
    platform: '神州租车',
    brand: '丰田',
    model: '卡罗拉',
    type: '经济型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 179,
    deposit: 3000,
    insurance: {
      basic: { name: '基本保险', price: 40, coverage: '车辆损失险、第三者责任险(20万)' },
      enhanced: { name: '尊享保险', price: 80, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['蓝牙', '倒车影像', '自动空调']
  },
  {
    id: 'sz-3',
    platform: '神州租车',
    brand: '别克',
    model: '英朗',
    type: '经济型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 169,
    deposit: 3000,
    insurance: {
      basic: { name: '基本保险', price: 40, coverage: '车辆损失险、第三者责任险(20万)' },
      enhanced: { name: '尊享保险', price: 80, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['蓝牙', '倒车雷达', '定速巡航']
  },
  {
    id: 'sz-4',
    platform: '神州租车',
    brand: '大众',
    model: '帕萨特',
    type: '舒适型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 299,
    deposit: 5000,
    insurance: {
      basic: { name: '基本保险', price: 50, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '尊享保险', price: 100, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '导航', '倒车影像', '自动空调']
  },
  {
    id: 'sz-5',
    platform: '神州租车',
    brand: '丰田',
    model: '凯美瑞',
    type: '舒适型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 329,
    deposit: 5000,
    insurance: {
      basic: { name: '基本保险', price: 50, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '尊享保险', price: 100, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '导航', '倒车影像', '座椅加热']
  },
  {
    id: 'sz-6',
    platform: '神州租车',
    brand: '别克',
    model: 'GL8',
    type: '商务型',
    seats: 7,
    transmission: '自动',
    dailyPrice: 459,
    deposit: 8000,
    insurance: {
      basic: { name: '基本保险', price: 60, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '尊享保险', price: 120, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '导航', '倒车影像', '电动侧滑门']
  },
  {
    id: 'sz-7',
    platform: '神州租车',
    brand: '奥迪',
    model: 'A6L',
    type: '豪华型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 699,
    deposit: 15000,
    insurance: {
      basic: { name: '基本保险', price: 80, coverage: '车辆损失险、第三者责任险(100万)' },
      enhanced: { name: '尊享保险', price: 160, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '全景天窗', '导航', '座椅加热通风']
  },
  {
    id: 'sz-8',
    platform: '神州租车',
    brand: '宝马',
    model: '5系',
    type: '豪华型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 799,
    deposit: 15000,
    insurance: {
      basic: { name: '基本保险', price: 80, coverage: '车辆损失险、第三者责任险(100万)' },
      enhanced: { name: '尊享保险', price: 160, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '全景天窗', '导航', '座椅加热']
  },
  {
    id: 'sz-9',
    platform: '神州租车',
    brand: '本田',
    model: 'CR-V',
    type: 'SUV',
    seats: 5,
    transmission: '自动',
    dailyPrice: 279,
    deposit: 5000,
    insurance: {
      basic: { name: '基本保险', price: 50, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '尊享保险', price: 100, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '导航', '倒车影像', '全景天窗']
  },
  {
    id: 'sz-10',
    platform: '神州租车',
    brand: '奔驰',
    model: 'E级',
    type: '豪华型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 749,
    deposit: 18000,
    insurance: {
      basic: { name: '基本保险', price: 80, coverage: '车辆损失险、第三者责任险(100万)' },
      enhanced: { name: '尊享保险', price: 160, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '全景天窗', '导航', '座椅加热通风', '氛围灯']
  }
];

const yihaiCars = [
  {
    id: 'yh-1',
    platform: '一嗨租车',
    brand: '大众',
    model: '朗逸',
    type: '经济型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 149,
    deposit: 2000,
    insurance: {
      basic: { name: '基础保障', price: 35, coverage: '车辆损失险、第三者责任险(20万)' },
      enhanced: { name: '全面保障', price: 70, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['蓝牙', '倒车雷达', '空调']
  },
  {
    id: 'yh-2',
    platform: '一嗨租车',
    brand: '丰田',
    model: '雷凌',
    type: '经济型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 169,
    deposit: 2000,
    insurance: {
      basic: { name: '基础保障', price: 35, coverage: '车辆损失险、第三者责任险(20万)' },
      enhanced: { name: '全面保障', price: 70, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['蓝牙', '倒车影像', '自动空调']
  },
  {
    id: 'yh-3',
    platform: '一嗨租车',
    brand: '雪佛兰',
    model: '科鲁兹',
    type: '经济型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 159,
    deposit: 2000,
    insurance: {
      basic: { name: '基础保障', price: 35, coverage: '车辆损失险、第三者责任险(20万)' },
      enhanced: { name: '全面保障', price: 70, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['蓝牙', '倒车雷达', '定速巡航']
  },
  {
    id: 'yh-4',
    platform: '一嗨租车',
    brand: '大众',
    model: '迈腾',
    type: '舒适型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 289,
    deposit: 4000,
    insurance: {
      basic: { name: '基础保障', price: 45, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '全面保障', price: 90, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '导航', '倒车影像', '自动空调']
  },
  {
    id: 'yh-5',
    platform: '一嗨租车',
    brand: '日产',
    model: '天籁',
    type: '舒适型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 309,
    deposit: 4000,
    insurance: {
      basic: { name: '基础保障', price: 45, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '全面保障', price: 90, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '导航', '倒车影像', '座椅加热']
  },
  {
    id: 'yh-6',
    platform: '一嗨租车',
    brand: '别克',
    model: 'GL8',
    type: '商务型',
    seats: 7,
    transmission: '自动',
    dailyPrice: 439,
    deposit: 6000,
    insurance: {
      basic: { name: '基础保障', price: 55, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '全面保障', price: 110, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '导航', '倒车影像', '电动侧滑门']
  },
  {
    id: 'yh-7',
    platform: '一嗨租车',
    brand: '奥迪',
    model: 'A4L',
    type: '豪华型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 599,
    deposit: 12000,
    insurance: {
      basic: { name: '基础保障', price: 70, coverage: '车辆损失险、第三者责任险(100万)' },
      enhanced: { name: '全面保障', price: 140, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '全景天窗', '导航', '座椅加热']
  },
  {
    id: 'yh-8',
    platform: '一嗨租车',
    brand: '奔驰',
    model: 'E级',
    type: '豪华型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 749,
    deposit: 15000,
    insurance: {
      basic: { name: '基础保障', price: 70, coverage: '车辆损失险、第三者责任险(100万)' },
      enhanced: { name: '全面保障', price: 140, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '全景天窗', '导航', '座椅加热通风']
  },
  {
    id: 'yh-9',
    platform: '一嗨租车',
    brand: '丰田',
    model: 'RAV4',
    type: 'SUV',
    seats: 5,
    transmission: '自动',
    dailyPrice: 269,
    deposit: 4000,
    insurance: {
      basic: { name: '基础保障', price: 45, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '全面保障', price: 90, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '导航', '倒车影像', '全景天窗']
  }
];

module.exports = { shenzhouCars, yihaiCars };
