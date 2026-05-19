const express = require('express');
const cors = require('cors');
const path = require('path');
const { shenzhouCars, yihaiCars } = require('./data');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/cars', (req, res) => {
  try {
    const allCars = [...shenzhouCars, ...yihaiCars];
    res.json({
      success: true,
      data: allCars,
      total: allCars.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取车辆数据失败',
      error: error.message
    });
  }
});

app.get('/api/cars/shenzhou', (req, res) => {
  try {
    res.json({
      success: true,
      data: shenzhouCars,
      total: shenzhouCars.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取神州租车数据失败',
      error: error.message
    });
  }
});

app.get('/api/cars/yihai', (req, res) => {
  try {
    res.json({
      success: true,
      data: yihaiCars,
      total: yihaiCars.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取一嗨租车数据失败',
      error: error.message
    });
  }
});

app.get('/api/brands', (req, res) => {
  try {
    const allCars = [...shenzhouCars, ...yihaiCars];
    const brands = [...new Set(allCars.map(car => car.brand))].sort();
    res.json({
      success: true,
      data: brands
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取品牌列表失败',
      error: error.message
    });
  }
});

app.get('/api/types', (req, res) => {
  try {
    const allCars = [...shenzhouCars, ...yihaiCars];
    const types = [...new Set(allCars.map(car => car.type))].sort();
    res.json({
      success: true,
      data: types
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取车型列表失败',
      error: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`租车对比系统服务器运行在 http://localhost:${PORT}`);
});
