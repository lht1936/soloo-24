const shenzhouCars = [
  {
    id: 'sz-1',
    platform: '神州租车',
    brand: '雪佛兰',
    model: '科鲁兹',
    type: '经济型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 88,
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
    brand: '日产',
    model: '轩逸',
    type: '经济型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 122,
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
    brand: '本田',
    model: '凌派',
    type: '经济型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 108,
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
    model: '朗逸',
    type: '经济型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 160,
    deposit: 3000,
    insurance: {
      basic: { name: '基本保险', price: 40, coverage: '车辆损失险、第三者责任险(20万)' },
      enhanced: { name: '尊享保险', price: 80, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['蓝牙', '倒车雷达', '空调']
  },
  {
    id: 'sz-5',
    platform: '神州租车',
    brand: '丰田',
    model: '卡罗拉',
    type: '经济型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 170,
    deposit: 3000,
    insurance: {
      basic: { name: '基本保险', price: 40, coverage: '车辆损失险、第三者责任险(20万)' },
      enhanced: { name: '尊享保险', price: 80, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['蓝牙', '倒车影像', '自动空调']
  },
  {
    id: 'sz-6',
    platform: '神州租车',
    brand: '比亚迪',
    model: '秦PLUS EV',
    type: '新能源',
    seats: 5,
    transmission: '自动',
    dailyPrice: 320,
    deposit: 5000,
    insurance: {
      basic: { name: '基本保险', price: 50, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '尊享保险', price: 100, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['新能源', '快充', '蓝牙', '倒车影像', '大屏导航']
  },
  {
    id: 'sz-7',
    platform: '神州租车',
    brand: '广汽埃安',
    model: 'S',
    type: '新能源',
    seats: 5,
    transmission: '自动',
    dailyPrice: 290,
    deposit: 5000,
    insurance: {
      basic: { name: '基本保险', price: 50, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '尊享保险', price: 100, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['新能源', '快充', '蓝牙', '倒车影像', '全景天窗']
  },
  {
    id: 'sz-8',
    platform: '神州租车',
    brand: '大众',
    model: '帕萨特',
    type: '舒适型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 280,
    deposit: 5000,
    insurance: {
      basic: { name: '基本保险', price: 50, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '尊享保险', price: 100, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '导航', '倒车影像', '自动空调']
  },
  {
    id: 'sz-9',
    platform: '神州租车',
    brand: '丰田',
    model: '凯美瑞',
    type: '舒适型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 320,
    deposit: 5000,
    insurance: {
      basic: { name: '基本保险', price: 50, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '尊享保险', price: 100, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '导航', '倒车影像', '座椅加热']
  },
  {
    id: 'sz-10',
    platform: '神州租车',
    brand: '大众',
    model: '途观L',
    type: 'SUV',
    seats: 5,
    transmission: '自动',
    dailyPrice: 228,
    deposit: 5000,
    insurance: {
      basic: { name: '基本保险', price: 50, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '尊享保险', price: 100, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '导航', '倒车影像', '全景天窗']
  },
  {
    id: 'sz-11',
    platform: '神州租车',
    brand: '日产',
    model: '逍客',
    type: 'SUV',
    seats: 5,
    transmission: '自动',
    dailyPrice: 288,
    deposit: 5000,
    insurance: {
      basic: { name: '基本保险', price: 50, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '尊享保险', price: 100, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '导航', '倒车影像', '全景天窗']
  },
  {
    id: 'sz-12',
    platform: '神州租车',
    brand: '本田',
    model: 'CR-V',
    type: 'SUV',
    seats: 5,
    transmission: '自动',
    dailyPrice: 350,
    deposit: 5000,
    insurance: {
      basic: { name: '基本保险', price: 50, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '尊享保险', price: 100, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '导航', '倒车影像', '全景天窗']
  },
  {
    id: 'sz-13',
    platform: '神州租车',
    brand: '别克',
    model: 'GL8',
    type: '商务型',
    seats: 7,
    transmission: '自动',
    dailyPrice: 500,
    deposit: 8000,
    insurance: {
      basic: { name: '基本保险', price: 60, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '尊享保险', price: 120, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '导航', '倒车影像', '电动侧滑门']
  },
  {
    id: 'sz-14',
    platform: '神州租车',
    brand: '奥迪',
    model: 'A4L',
    type: '豪华型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 228,
    deposit: 12000,
    insurance: {
      basic: { name: '基本保险', price: 80, coverage: '车辆损失险、第三者责任险(100万)' },
      enhanced: { name: '尊享保险', price: 160, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '全景天窗', '导航', '座椅加热']
  },
  {
    id: 'sz-15',
    platform: '神州租车',
    brand: '宝马',
    model: '3系',
    type: '豪华型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 298,
    deposit: 12000,
    insurance: {
      basic: { name: '基本保险', price: 80, coverage: '车辆损失险、第三者责任险(100万)' },
      enhanced: { name: '尊享保险', price: 160, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '全景天窗', '导航', '座椅加热']
  },
  {
    id: 'sz-16',
    platform: '神州租车',
    brand: '沃尔沃',
    model: 'S90',
    type: '豪华型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 254,
    deposit: 12000,
    insurance: {
      basic: { name: '基本保险', price: 80, coverage: '车辆损失险、第三者责任险(100万)' },
      enhanced: { name: '尊享保险', price: 160, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '全景天窗', '导航', '座椅加热']
  },
  {
    id: 'sz-17',
    platform: '神州租车',
    brand: '奥迪',
    model: 'A6L',
    type: '豪华型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 850,
    deposit: 15000,
    insurance: {
      basic: { name: '基本保险', price: 80, coverage: '车辆损失险、第三者责任险(100万)' },
      enhanced: { name: '尊享保险', price: 160, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '全景天窗', '导航', '座椅加热通风']
  },
  {
    id: 'sz-18',
    platform: '神州租车',
    brand: '宝马',
    model: '5系',
    type: '豪华型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 900,
    deposit: 15000,
    insurance: {
      basic: { name: '基本保险', price: 80, coverage: '车辆损失险、第三者责任险(100万)' },
      enhanced: { name: '尊享保险', price: 160, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '全景天窗', '导航', '座椅加热']
  },
  {
    id: 'sz-19',
    platform: '神州租车',
    brand: '奔驰',
    model: 'E级',
    type: '豪华型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 950,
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
    dailyPrice: 159,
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
    dailyPrice: 139,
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
    brand: '特斯拉',
    model: 'Model 3',
    type: '新能源',
    seats: 5,
    transmission: '自动',
    dailyPrice: 380,
    deposit: 8000,
    insurance: {
      basic: { name: '基础保障', price: 50, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '全面保障', price: 100, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['新能源', '快充', '自动驾驶', '大屏导航', '全景天窗']
  },
  {
    id: 'yh-5',
    platform: '一嗨租车',
    brand: '小鹏',
    model: 'P7',
    type: '新能源',
    seats: 5,
    transmission: '自动',
    dailyPrice: 350,
    deposit: 6000,
    insurance: {
      basic: { name: '基础保障', price: 50, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '全面保障', price: 100, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['新能源', '快充', '自动驾驶', '大屏导航', '全景天窗']
  },
  {
    id: 'yh-6',
    platform: '一嗨租车',
    brand: '大众',
    model: 'ID.4',
    type: '新能源',
    seats: 5,
    transmission: '自动',
    dailyPrice: 320,
    deposit: 5000,
    insurance: {
      basic: { name: '基础保障', price: 50, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '全面保障', price: 100, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['新能源', '快充', '蓝牙', '倒车影像', '全景天窗']
  },
  {
    id: 'yh-7',
    platform: '一嗨租车',
    brand: '大众',
    model: '迈腾',
    type: '舒适型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 279,
    deposit: 4000,
    insurance: {
      basic: { name: '基础保障', price: 45, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '全面保障', price: 90, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '导航', '倒车影像', '自动空调']
  },
  {
    id: 'yh-8',
    platform: '一嗨租车',
    brand: '日产',
    model: '天籁',
    type: '舒适型',
    seats: 5,
    transmission: '自动',
    dailyPrice: 299,
    deposit: 4000,
    insurance: {
      basic: { name: '基础保障', price: 45, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '全面保障', price: 90, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '导航', '倒车影像', '座椅加热']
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
  },
  {
    id: 'yh-10',
    platform: '一嗨租车',
    brand: '别克',
    model: 'GL8',
    type: '商务型',
    seats: 7,
    transmission: '自动',
    dailyPrice: 480,
    deposit: 6000,
    insurance: {
      basic: { name: '基础保障', price: 55, coverage: '车辆损失险、第三者责任险(50万)' },
      enhanced: { name: '全面保障', price: 110, coverage: '含车损免赔、全车盗抢险、车上人员险' }
    },
    features: ['真皮座椅', '导航', '倒车影像', '电动侧滑门']
  },
  {
    id: 'yh-11',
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
    id: 'yh-12',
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
  }
];

module.exports = { shenzhouCars, yihaiCars };
