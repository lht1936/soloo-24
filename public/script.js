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
    const platformFilter = document.getElementById('platformFilter').value;
    const brandFilter = document.getElementById('brandFilter').value;
    const typeFilter = document.getElementById('typeFilter').value;
    const sortBy = document.getElementById('sortBy').value;

    let filteredCars = [...allCars];

    if (platformFilter !== 'all') {
        filteredCars = filteredCars.filter(car => car.platform === platformFilter);
    }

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

    renderCars(filteredCars);
    updateStats(filteredCars);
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

document.getElementById('platformFilter').addEventListener('change', applyFiltersAndSort);
document.getElementById('brandFilter').addEventListener('change', applyFiltersAndSort);
document.getElementById('typeFilter').addEventListener('change', applyFiltersAndSort);
document.getElementById('sortBy').addEventListener('change', applyFiltersAndSort);

fetchData();
