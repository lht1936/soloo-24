let allCars = [];

async function fetchData() {
    try {
        const [carsRes, brandsRes, typesRes] = await Promise.all([
            fetch('/api/cars'),
            fetch('/api/brands'),
            fetch('/api/types')
        ]);

        const carsData = await carsRes.json();
        const brandsData = await brandsRes.json();
        const typesData = await typesRes.json();

        if (carsData.success) {
            allCars = carsData.data;
        }

        if (brandsData.success) {
            populateBrandFilter(brandsData.data);
        }

        if (typesData.success) {
            populateTypeFilter(typesData.data);
        }

        applyFiltersAndSort();
    } catch (error) {
        console.error('获取数据失败:', error);
    }
}

function populateBrandFilter(brands) {
    const brandSelect = document.getElementById('brandFilter');
    brands.forEach(brand => {
        const option = document.createElement('option');
        option.value = brand;
        option.textContent = brand;
        brandSelect.appendChild(option);
    });
}

function populateTypeFilter(types) {
    const typeSelect = document.getElementById('typeFilter');
    types.forEach(type => {
        const option = document.createElement('option');
        option.value = type;
        option.textContent = type;
        typeSelect.appendChild(option);
    });
}

function applyFiltersAndSort() {
    const viewMode = document.getElementById('viewMode').value;
    const brandFilter = document.getElementById('brandFilter').value;
    const typeFilter = document.getElementById('typeFilter').value;
    const sortBy = document.getElementById('sortBy').value;

    let filteredCars = [...allCars];

    if (brandFilter !== 'all') {
        filteredCars = filteredCars.filter(car => car.brand === brandFilter);
    }

    if (typeFilter !== 'all') {
        filteredCars = filteredCars.filter(car => car.type === typeFilter);
    }

    switch (sortBy) {
        case 'price-asc':
            filteredCars.sort((a, b) => a.dailyPrice - b.dailyPrice);
            break;
        case 'price-desc':
            filteredCars.sort((a, b) => b.dailyPrice - a.dailyPrice);
            break;
        case 'brand':
            filteredCars.sort((a, b) => a.brand.localeCompare(b.brand));
            break;
    }

    if (viewMode === 'comparison') {
        renderComparisonView(filteredCars);
        document.getElementById('comparisonView').style.display = 'flex';
        document.getElementById('carsGrid').style.display = 'none';
    } else {
        renderCars(filteredCars);
        document.getElementById('comparisonView').style.display = 'none';
        document.getElementById('carsGrid').style.display = 'grid';
    }

    updateStats(filteredCars);
}

function groupCarsByModel(cars) {
    const grouped = {};
    cars.forEach(car => {
        const key = `${car.brand}-${car.model}`;
        if (!grouped[key]) {
            grouped[key] = {
                brand: car.brand,
                model: car.model,
                type: car.type,
                cars: []
            };
        }
        grouped[key].cars.push(car);
    });
    return Object.values(grouped);
}

function renderComparisonView(cars) {
    const view = document.getElementById('comparisonView');
    const groupedCars = groupCarsByModel(cars);

    const sortBy = document.getElementById('sortBy').value;
    if (sortBy === 'price-asc') {
        groupedCars.sort((a, b) => {
            const priceA = Math.min(...a.cars.map(c => c.dailyPrice));
            const priceB = Math.min(...b.cars.map(c => c.dailyPrice));
            return priceA - priceB;
        });
    } else if (sortBy === 'price-desc') {
        groupedCars.sort((a, b) => {
            const priceA = Math.max(...a.cars.map(c => c.dailyPrice));
            const priceB = Math.max(...b.cars.map(c => c.dailyPrice));
            return priceB - priceA;
        });
    } else {
        groupedCars.sort((a, b) => a.brand.localeCompare(b.brand));
    }

    if (groupedCars.length === 0) {
        view.innerHTML = `
            <div style="text-align: center; padding: 60px; background: white; border-radius: 12px;">
                <div style="font-size: 48px; margin-bottom: 20px;">🚗</div>
                <h3 style="color: #666;">没有找到符合条件的车辆</h3>
                <p style="color: #999; margin-top: 10px;">请尝试调整筛选条件</p>
            </div>
        `;
        return;
    }

    view.innerHTML = groupedCars.map(group => {
        const shenzhouCar = group.cars.find(c => c.platform === '神州租车');
        const yihaiCar = group.cars.find(c => c.platform === '一嗨租车');
        
        let priceDiff = '';
        if (shenzhouCar && yihaiCar) {
            const diff = yihaiCar.dailyPrice - shenzhouCar.dailyPrice;
            if (diff < 0) {
                priceDiff = `<span class="price-difference cheaper">便宜¥${Math.abs(diff)}</span>`;
            } else if (diff > 0) {
                priceDiff = `<span class="price-difference more-expensive">贵¥${diff}</span>`;
            }
        }

        return `
            <div class="comparison-row">
                <div class="comparison-header">
                    <span class="comparison-car-name">${group.brand} ${group.model}</span>
                    <span class="comparison-car-type">${group.type}</span>
                </div>
                <div class="comparison-body">
                    ${shenzhouCar ? `
                        <div class="comparison-platform platform-shenzhou">
                            <div class="platform-header">
                                <div class="platform-logo">神州</div>
                                <span class="platform-name">神州租车</span>
                            </div>
                            <div class="platform-details">
                                <div class="detail-row">
                                    <span class="detail-label">座位数</span>
                                    <span class="detail-value">${shenzhouCar.seats}座</span>
                                </div>
                                <div class="detail-row">
                                    <span class="detail-label">变速箱</span>
                                    <span class="detail-value">${shenzhouCar.transmission}</span>
                                </div>
                                <div class="detail-row">
                                    <span class="detail-label">基础保险</span>
                                    <span class="detail-value">¥${shenzhouCar.insurance.basic.price}/天</span>
                                </div>
                                <div class="detail-row">
                                    <span class="detail-label">押金</span>
                                    <span class="detail-value">¥${shenzhouCar.deposit.toLocaleString()}</span>
                                </div>
                            </div>
                            <div class="platform-price">
                                <div class="price-display">
                                    <span class="price-amount" style="color: #ff6b6b;">¥${shenzhouCar.dailyPrice}</span>
                                    <span class="price-unit">/天</span>
                                </div>
                                <button class="insurance-btn-small" onclick="showInsurance('${shenzhouCar.id}')">保险详情</button>
                            </div>
                        </div>
                    ` : ''}
                    ${yihaiCar ? `
                        <div class="comparison-platform platform-yihai">
                            <div class="platform-header">
                                <div class="platform-logo">一嗨</div>
                                <span class="platform-name">一嗨租车</span>
                            </div>
                            <div class="platform-details">
                                <div class="detail-row">
                                    <span class="detail-label">座位数</span>
                                    <span class="detail-value">${yihaiCar.seats}座</span>
                                </div>
                                <div class="detail-row">
                                    <span class="detail-label">变速箱</span>
                                    <span class="detail-value">${yihaiCar.transmission}</span>
                                </div>
                                <div class="detail-row">
                                    <span class="detail-label">基础保险</span>
                                    <span class="detail-value">¥${yihaiCar.insurance.basic.price}/天</span>
                                </div>
                                <div class="detail-row">
                                    <span class="detail-label">押金</span>
                                    <span class="detail-value">¥${yihaiCar.deposit.toLocaleString()}</span>
                                </div>
                            </div>
                            <div class="platform-price">
                                <div class="price-display">
                                    <span class="price-amount" style="color: #4ecdc4;">¥${yihaiCar.dailyPrice}</span>
                                    <span class="price-unit">/天</span>
                                    ${priceDiff}
                                </div>
                                <button class="insurance-btn-small" onclick="showInsurance('${yihaiCar.id}')">保险详情</button>
                            </div>
                        </div>
                    ` : ''}
                    ${(!shenzhouCar || !yihaiCar) ? `
                        <div class="single-platform-note">
                            ${!shenzhouCar ? '神州租车暂无此车型' : ''}
                            ${!yihaiCar ? '一嗨租车暂无此车型' : ''}
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }).join('');
}

function renderCars(cars) {
    const grid = document.getElementById('carsGrid');
    
    if (cars.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px; background: white; border-radius: 12px;">
                <div style="font-size: 48px; margin-bottom: 20px;">🚗</div>
                <h3 style="color: #666;">没有找到符合条件的车辆</h3>
                <p style="color: #999; margin-top: 10px;">请尝试调整筛选条件</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = cars.map(car => `
        <div class="car-card">
            <div class="car-platform ${car.platform === '神州租车' ? 'platform-shenzhou' : 'platform-yihai'}">
                ${car.platform}
            </div>
            <div class="car-info">
                <div class="car-header">
                    <div class="car-brand-model">
                        <div class="car-brand">${car.brand}</div>
                        <div class="car-model">${car.model}</div>
                    </div>
                    <span class="car-type">${car.type}</span>
                </div>
                
                <div class="car-details">
                    <div class="detail-item">
                        <span class="icon">👥</span>
                        <span>${car.seats}座</span>
                    </div>
                    <div class="detail-item">
                        <span class="icon">⚙️</span>
                        <span>${car.transmission}</span>
                    </div>
                </div>

                <div class="car-features">
                    ${car.features.map(f => `<span class="feature-tag">${f}</span>`).join('')}
                </div>

                <div class="car-footer">
                    <div class="car-price">
                        <span class="price-value">¥${car.dailyPrice}</span>
                        <span class="price-unit">/天</span>
                    </div>
                    <button class="insurance-btn" onclick="showInsurance('${car.id}')">
                        保险详情
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function updateStats(cars) {
    document.getElementById('totalCount').textContent = cars.length;
    document.getElementById('shenzhouCount').textContent = cars.filter(c => c.platform === '神州租车').length;
    document.getElementById('yihaiCount').textContent = cars.filter(c => c.platform === '一嗨租车').length;
}

function showInsurance(carId) {
    const car = allCars.find(c => c.id === carId);
    if (!car) return;

    const modal = document.getElementById('insuranceModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');

    modalTitle.textContent = `${car.brand} ${car.model} - 保险详情`;
    
    modalBody.innerHTML = `
        <div class="insurance-item">
            <div class="insurance-name">${car.insurance.basic.name}</div>
            <div class="insurance-price">¥${car.insurance.basic.price}/天</div>
            <div class="insurance-coverage">${car.insurance.basic.coverage}</div>
        </div>
        <div class="insurance-item">
            <div class="insurance-name">${car.insurance.enhanced.name}</div>
            <div class="insurance-price">¥${car.insurance.enhanced.price}/天</div>
            <div class="insurance-coverage">${car.insurance.enhanced.coverage}</div>
        </div>
        <div class="deposit-info">
            <h4>💳 押金信息</h4>
            <p>租车押金：¥${car.deposit.toLocaleString()}</p>
        </div>
    `;

    modal.classList.add('show');
}

function closeModal() {
    const modal = document.getElementById('insuranceModal');
    modal.classList.remove('show');
}

document.getElementById('insuranceModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

document.getElementById('viewMode').addEventListener('change', applyFiltersAndSort);
document.getElementById('brandFilter').addEventListener('change', applyFiltersAndSort);
document.getElementById('typeFilter').addEventListener('change', applyFiltersAndSort);
document.getElementById('sortBy').addEventListener('change', applyFiltersAndSort);

fetchData();
