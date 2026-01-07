import { productData, categoryNames, initialState } from './data.js';
import { formatCurrency, showToast, getCategoryName, calculateMaxQuantity, validateInitialAmount, formatDateTime } from './utils.js';

// 应用状态
let state = { ...initialState };
let products = [];
let selectedProduct = null;
let currentSort = 'default'; // default, price-asc, price-desc

// DOM 元素引用
const elements = {
    // 头部区域
    initialAmount: document.getElementById('initial-amount'),
    startBtn: document.getElementById('start-btn'),
    
    // 余额和统计
    currentBalance: document.getElementById('current-balance'),
    balanceChange: document.getElementById('balance-change'),
    totalSpent: document.getElementById('total-spent'),
    totalTransactions: document.getElementById('total-transactions'),
    resetBtn: document.getElementById('reset-btn'),
    spendAllBtn: document.getElementById('spend-all-btn'),
    
    // 历史记录
    historyContainer: document.getElementById('history-container'),
    emptyHistory: document.getElementById('empty-history'),
    clearHistoryBtn: document.getElementById('clear-history-btn'),
    
    // 商品列表
    searchInput: document.getElementById('search-input'),
    categoryButtons: document.getElementById('category-buttons'),
    sortAscBtn: document.getElementById('sort-asc-btn'),
    sortDescBtn: document.getElementById('sort-desc-btn'),
    productsContainer: document.getElementById('products-container'),
    
    // 购买弹窗
    purchaseModal: document.getElementById('purchase-modal'),
    closeModal: document.getElementById('close-modal'),
    modalProductName: document.getElementById('modal-product-name'),
    modalProductImage: document.getElementById('modal-product-image'),
    modalProductPrice: document.getElementById('modal-product-price'),
    modalBalance: document.getElementById('modal-balance'),
    decreaseQuantity: document.getElementById('decrease-quantity'),
    quantityInput: document.getElementById('quantity-input'),
    increaseQuantity: document.getElementById('increase-quantity'),
    totalPrice: document.getElementById('total-price'),
    insufficientFunds: document.getElementById('insufficient-funds'),
    cancelPurchase: document.getElementById('cancel-purchase'),
    confirmPurchase: document.getElementById('confirm-purchase'),
    spendAllItemBtn: document.getElementById('spend-all-item-btn'),
    
    // 重置弹窗
    resetModal: document.getElementById('reset-modal'),
    cancelReset: document.getElementById('cancel-reset'),
    confirmReset: document.getElementById('confirm-reset'),
    
    // 全局一键花光弹窗
    spendAllModal: document.getElementById('spend-all-modal'),
    cancelSpendAll: document.getElementById('cancel-spend-all'),
    confirmSpendAll: document.getElementById('confirm-spend-all'),
    spendAllSelect: document.getElementById('spend-all-select'),
    
    // 花光效果展示弹窗
    impactModal: document.getElementById('impact-modal'),
    closeImpactModal: document.getElementById('close-impact-modal'),
    confirmImpact: document.getElementById('confirm-impact'),
    impactTitle: document.getElementById('impact-title'),
    impactDescription: document.getElementById('impact-description'),
    
    // 富豪选择器
    billionaireSelect: document.getElementById('billionaire-select')
};

/**
 * 更新余额显示
 * @param {number} amount - 新的余额
 * @param {boolean} isIncrease - 是否为增加余额
 */
function updateBalance(amount, isIncrease = false) {
    const previousBalance = state.currentBalance;
    state.currentBalance = amount;
    
    // 添加动画效果
    elements.currentBalance.classList.add('balance-animation');
    if (isIncrease) {
        elements.currentBalance.classList.add('balance-increase');
    } else {
        elements.currentBalance.classList.add('balance-decrease');
    }
    
    // 显示余额变化
    const difference = Math.abs(state.currentBalance - previousBalance);
    if (difference > 0) {
        elements.balanceChange.textContent = `${isIncrease ? '+' : '-'}${formatCurrency(difference)}`;
        
        // 重置基础类并添加颜色
        const baseClasses = "text-sm font-bold transition-all duration-300 transform px-2 py-0.5 rounded backdrop-blur-sm shadow-sm border border-white/10 opacity-0 -translate-x-4";
        const colorClasses = isIncrease 
            ? "bg-green-400/30 text-green-50" 
            : "bg-pink-500/30 text-pink-50";
            
        elements.balanceChange.className = `${baseClasses} ${colorClasses}`;
        
        // 强制重绘以触发动画
        void elements.balanceChange.offsetWidth;
        
        // 显示状态
        elements.balanceChange.classList.remove('opacity-0', '-translate-x-4');
        elements.balanceChange.classList.add('opacity-100', 'translate-x-0');
        
        // 3秒后隐藏变化提示
        setTimeout(() => {
            elements.balanceChange.classList.remove('opacity-100', 'translate-x-0');
            elements.balanceChange.classList.add('opacity-0', '-translate-x-4');
        }, 3000);
    }
    
    // 更新余额显示
    elements.currentBalance.textContent = formatCurrency(state.currentBalance);
    
    // 移除动画类
    setTimeout(() => {
        elements.currentBalance.classList.remove('balance-animation', 'balance-increase', 'balance-decrease');
    }, 500);
    
    // 更新统计信息
    updateStatistics();
}

/**
 * 更新统计信息显示
 */
function updateStatistics() {
    const totalSpent = state.initialBalance - state.currentBalance;
    elements.totalSpent.textContent = formatCurrency(totalSpent);
    
    // 计算所有商品的总数量
    const totalItems = state.transactions.reduce((sum, t) => sum + t.quantity, 0);
    elements.totalTransactions.textContent = totalItems;
}

/**
 * 添加交易记录
 * @param {Object} product - 商品对象
 * @param {number} quantity - 购买数量
 * @param {number} totalPrice - 总价格
 */
function addTransaction(product, quantity, totalPrice) {
    // 检查是否已有该商品的交易记录
    const existingIndex = state.transactions.findIndex(t => t.product === product.name);
    
    if (existingIndex !== -1) {
        // 更新现有记录
        const existing = state.transactions[existingIndex];
        existing.quantity += quantity;
        existing.total += totalPrice;
        existing.timestamp = new Date(); // 更新时间戳
        
        // 移动到顶部
        state.transactions.splice(existingIndex, 1);
        state.transactions.unshift(existing);
    } else {
        // 添加新记录
        const transaction = {
            id: Date.now(),
            product: product.name,
            category: product.category,
            price: product.price,
            quantity: quantity,
            total: totalPrice,
            timestamp: new Date()
        };
        state.transactions.unshift(transaction);
    }
    
    renderHistory();
    updateStatistics();
}

/**
 * 渲染消费记录
 */
function renderHistory() {
    // 清空历史记录容器
    elements.historyContainer.innerHTML = '';
    
    // 显示或隐藏空历史提示
    if (state.transactions.length === 0) {
        elements.emptyHistory.classList.remove('hidden');
    } else {
        elements.emptyHistory.classList.add('hidden');
        
        // 渲染每条交易记录
        state.transactions.forEach(transaction => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item p-3 mb-2 bg-white/40 rounded-xl border border-white/50 hover:bg-white/60 transition-all';
            
            historyItem.innerHTML = `
                <div class="mb-2">
                    <h4 class="font-bold text-slate-800 text-sm break-words leading-tight">${transaction.product}</h4>
                </div>
                <div class="flex justify-between items-center text-xs text-slate-500">
                    <span class="flex items-center gap-1 bg-white/50 px-2 py-1 rounded-lg border border-white/40">
                        <i class="fas fa-shopping-bag text-indigo-400 text-[10px]"></i>
                        <span class="font-medium text-slate-600">x${transaction.quantity}</span>
                    </span>
                    <span class="font-bold text-rose-500 whitespace-nowrap text-sm">-${formatCurrency(transaction.total)}</span>
                </div>
            `;
            
            elements.historyContainer.appendChild(historyItem);
        });
    }
}

/**
 * 渲染商品列表
 * @param {Array} filteredProducts - 过滤后的商品列表（可选）
 */
function renderProducts(filteredProducts = null) {
    // 清空商品容器
    elements.productsContainer.innerHTML = '';
    
    // 使用过滤后的商品或全部商品
    const productsToRender = filteredProducts || products;
    
    // 如果没有商品，显示提示
    if (productsToRender.length === 0) {
        elements.productsContainer.innerHTML = `
            <div class="col-span-full text-center text-neutral py-8">
                <i class="fa fa-search text-4xl mb-2 opacity-50"></i>
                <p>没有找到匹配的商品</p>
            </div>
        `;
        return;
    }
    
    // 渲染每个商品
    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-100 flex flex-col h-full';
        
        // 检查余额是否足够购买
        const canAfford = state.currentBalance >= product.price;
        
        productCard.innerHTML = `
            <div class="product-image-container relative mb-4 h-[200px] overflow-hidden rounded-xl bg-gray-100 group shrink-0" style="height: 200px;">
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110" style="height: 200px !important; min-height: 200px; width: 100%;" onerror="this.onerror=null; this.src='https://placehold.co/300x200?text=No+Image';">
                <span class="badge ${canAfford ? 'bg-green-500 text-white' : 'bg-red-500 text-white'} px-2 py-1 rounded text-xs font-bold absolute top-2 right-2 shadow-sm backdrop-blur-sm bg-opacity-90">
                    ${canAfford ? '可购买' : '余额不足'}
                </span>
            </div>
            <div class="flex flex-col flex-1">
                <div class="flex justify-between items-start mb-1">
                    <h3 class="text-lg font-bold text-slate-800 line-clamp-1 flex-1 mr-2" title="${product.name}">${product.name}</h3>
                </div>
                <p class="text-sm text-slate-500 mb-4 line-clamp-2 h-10 leading-relaxed">${product.description}</p>
                
                <div class="mt-auto">
                    <div class="flex justify-between items-end mb-4">
                        <span class="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 tracking-tight">${formatCurrency(product.price)}</span>
                        <span class="text-xs px-2 py-1 bg-slate-100 text-slate-500 rounded-full font-medium">${getCategoryName(product.category, categoryNames)}</span>
                    </div>
                    
                    <div class="grid grid-cols-2 gap-3">
                        <button class="buy-btn btn-primary py-2 text-sm shadow-md hover:shadow-lg transition-shadow ${!canAfford ? 'opacity-50 cursor-not-allowed' : ''}" ${!canAfford ? 'disabled' : ''}>
                            <i class="fa fa-shopping-cart mr-1"></i>购买
                        </button>
                        <button class="spend-all-item-btn btn-outline border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 hover:text-indigo-600 py-2 text-sm transition-colors ${!canAfford ? 'opacity-50 cursor-not-allowed' : ''}" ${!canAfford ? 'disabled' : ''}>
                            <i class="fa fa-bolt mr-1"></i>花光
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // 数据绑定（不再需要手动绑定事件，改为委托）
        productCard.dataset.productId = product.id;
        
        elements.productsContainer.appendChild(productCard);
    });
}

/**
 * 打开购买确认弹窗
 * @param {Object} product - 要购买的商品
 */
function openPurchaseModal(product) {
    console.log('openPurchaseModal called for:', product.name);
    selectedProduct = product;
    
    // 确保元素存在 (如果初始化时未找到，重新获取)
    let modal = elements.purchaseModal;
    if (!modal) {
        modal = document.getElementById('purchase-modal');
        elements.purchaseModal = modal;
    }

    const nameEl = document.getElementById('modal-product-name');
    const imgEl = document.getElementById('modal-product-image');
    const priceEl = document.getElementById('modal-product-price');
    const balanceEl = document.getElementById('modal-balance');
    const quantityInput = document.getElementById('quantity-input');
    
    if (!modal) {
        console.error('Purchase modal element not found!');
        alert('无法打开购买窗口，请刷新页面重试');
        return;
    }

    // 设置弹窗内容
    if (nameEl) nameEl.textContent = product.name;
    if (imgEl) {
        imgEl.src = product.image;
        imgEl.alt = product.name;
    }
    if (priceEl) priceEl.textContent = formatCurrency(product.price);
    if (balanceEl) balanceEl.textContent = formatCurrency(state.currentBalance);
    
    // 重置数量
    if (quantityInput) {
        quantityInput.value = 1;
        // 更新总价，注意防止 updateTotalPrice 出错
        try {
            updateTotalPrice();
        } catch (e) {
            console.error('Error updating total price:', e);
        }
    }
    
    // 显示弹窗 (强制移除 hidden 并设置 display)
    modal.classList.remove('hidden');
    modal.style.display = 'flex'; // 强制显示，防止 hidden 类未生效
    console.log('Modal shown');
}

/**
 * 更新购买弹窗中的总价显示
 */
function updateTotalPrice() {
    const quantityInput = elements.quantityInput || document.getElementById('quantity-input');
    if (!quantityInput) return;
    
    const quantity = parseInt(quantityInput.value) || 1;
    const total = selectedProduct.price * quantity;
    
    if (elements.totalPrice) elements.totalPrice.textContent = formatCurrency(total);
    
    // 检查余额是否足够
    const confirmBtn = elements.confirmPurchase || document.getElementById('confirm-purchase');
    const insufficientMsg = elements.insufficientFunds || document.getElementById('insufficient-funds');
    
    if (total > state.currentBalance) {
        if (insufficientMsg) insufficientMsg.classList.remove('hidden');
        if (confirmBtn) {
            confirmBtn.disabled = true;
            confirmBtn.classList.add('opacity-50', 'cursor-not-allowed');
        }
    } else {
        if (insufficientMsg) insufficientMsg.classList.add('hidden');
        if (confirmBtn) {
            confirmBtn.disabled = false;
            confirmBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        }
    }
}

/**
 * 执行购买操作
 */
function executePurchase() {
    console.log('executePurchase called');
    const quantityInput = elements.quantityInput || document.getElementById('quantity-input');
    if (!quantityInput) {
        console.error('Quantity input not found');
        return;
    }

    const quantity = parseInt(quantityInput.value);
    console.log('Quantity:', quantity);
    
    if (!selectedProduct) {
        console.error('No selected product');
        return;
    }

    const total = selectedProduct.price * quantity;
    console.log('Total price:', total, 'Current balance:', state.currentBalance);
    
    // 检查余额是否足够
    if (total > state.currentBalance) {
        showToast('余额不足，无法完成购买', 'error');
        return;
    }
    
    // 更新余额
    updateBalance(state.currentBalance - total);
    
    // 添加交易记录
    addTransaction(selectedProduct, quantity, total);
    
    // 关闭弹窗
    const modal = elements.purchaseModal || document.getElementById('purchase-modal');
    if (modal) {
        modal.classList.add('hidden');
        modal.style.display = ''; // 清除内联样式
    }
    
    // 显示成功提示
    showToast(`成功购买 ${selectedProduct.name} x ${quantity}`, 'success');
    
    // 重新渲染商品列表（更新可购买状态）
    filterProducts();
}

/**
 * 列表中快速购买（数量为 1）
 */
function executeQuickPurchase(product) {
    if (!product) return;
    const quantity = 1;
    const total = product.price * quantity;
    
    if (total > state.currentBalance) {
        showToast('余额不足，无法完成购买', 'error');
        return;
    }
    
    updateBalance(state.currentBalance - total);
    addTransaction(product, quantity, total);
    showToast(`成功购买 ${product.name} x ${quantity}`, 'success');
    filterProducts();
}

/**
 * 生成购买影响描述
 * @param {Object} product - 商品对象
 * @param {number} quantity - 购买数量
 * @param {number} totalCost - 总花费
 * @returns {string} 影响描述
 */
function generateImpactDescription(product, quantity, totalCost) {
    const chinaPop = 1400000000; // 中国人口 14亿
    const moonDistKm = 384400; // 地月距离 km
    const earthCircumferenceKm = 40075; // 地球赤道周长 km
    const everestHeight = 8848; // 珠峰高度 m
    
    const formattedQuantity = quantity.toLocaleString('zh-CN');
    const formattedCost = formatCurrency(totalCost);

    // 0. 特定商品ID的定制逻辑
    
    // 学区大平层 (ID: 221)
    if (product.id === 221) {
        // 假设一套大平层加上公摊和间距，宽度约 20米
        const unitWidthM = 20;
        const totalLengthKm = (quantity * unitWidthM) / 1000;
        const totalLengthM = quantity * unitWidthM;
        
        let lengthStr = '';
        if (totalLengthKm >= 1) {
            lengthStr = `${totalLengthKm.toLocaleString('zh-CN', {maximumFractionDigits: 2})} 公里`;
        } else {
            lengthStr = `${totalLengthM.toLocaleString('zh-CN')} 米`;
        }
        
        return `你一口气买下了 ${formattedQuantity} 套学区大平层！把它们肩并肩连起来，长度达到了 ${lengthStr}。这下全世界的孩子都能上重点了！`;
    }

    // 天选打工人 (ID: 109)
    if (product.id === 109) {
        // 设定：单价 50,000 元代表打工人一个月的积蓄
        // quantity 即为 月数
        const months = quantity;
        const years = (months / 12).toFixed(1);
        
        return `这笔钱相当于一个天选打工人不吃不喝奋斗了 ${formattedQuantity} 个月，也就是 ${years} 年！打工魂，燃烧到了尽头...`;
    }

    // 1. 特殊商品逻辑 (根据名称关键词或分类)
    
    // 奶茶/饮料/食品类
    if (product.name.includes('奶茶') || product.name.includes('水') || product.category === 'food') {
        // 假设一杯奶茶/水 500ml，或者按人头算
        const perCapitaInt = Math.floor(quantity / chinaPop);
        const perCapita = (quantity / chinaPop).toFixed(2);
        
        if (quantity >= chinaPop) {
            return `花了 ${formattedCost} 买了 ${formattedQuantity} 份。这够全国 14 亿人${product.name}自由了！全国所有人一起喝，每人也能分到 ${Math.floor(quantity / chinaPop)} 份，简直是普天同庆！`;
        } else if (quantity >= chinaPop / 100) { // 1400万
             return `你请了 ${(quantity / 10000000).toFixed(2)} 千万人享用${product.name}，这相当于请了整个深圳或广州的人口喝下午茶！`;
        }
    }
    
    // 房产类
    if (product.category === 'property' || product.name.includes('房') || product.name.includes('院') || product.name.includes('岛')) {
        // 假设平均一套房子/岛屿面宽 10米 (估算值，为了夸张效果)
        const unitWidthM = 10;
        const totalLengthKm = (quantity * unitWidthM) / 1000;
        
        if (totalLengthKm >= moonDistKm) {
            const trips = (totalLengthKm / moonDistKm).toFixed(1);
            return `这笔钱买了 ${formattedQuantity} 套/座。把它们连起来，长度达到 ${Math.round(totalLengthKm).toLocaleString()} 公里，能从中国排到月球，再绕月球 ${trips} 圈！`;
        } else if (totalLengthKm >= earthCircumferenceKm) {
            const circles = (totalLengthKm / earthCircumferenceKm).toFixed(1);
            return `这些${product.name}连起来有 ${Math.round(totalLengthKm).toLocaleString()} 公里长，可以绕地球赤道 ${circles} 圈！`;
        } else if (totalLengthKm > 100) {
            return `这些${product.name}连起来有 ${Math.round(totalLengthKm).toLocaleString()} 公里长，相当于修了一条跨越省份的长廊。`;
        }
    }
    
    // 电子产品/手机
    if (product.category === 'electronics' || product.name.includes('手机') || product.name.includes('Mac')) {
        // 假设厚度 1cm (0.01m)
        const thicknessM = 0.01;
        const totalHeightM = quantity * thicknessM;
        
        if (totalHeightM > everestHeight) {
            const times = (totalHeightM / everestHeight).toFixed(1);
            return `买了 ${formattedQuantity} 台设备。把它们叠起来高度达到 ${Math.round(totalHeightM).toLocaleString()} 米，是珠穆朗玛峰的 ${times} 倍高！`;
        }
    }
    
    // 交通工具
    if (product.category === 'cars' || product.name.includes('车') || product.name.includes('飞机')) {
         if (quantity > 10000) {
             return `你组建了一支拥有 ${formattedQuantity} 辆/架${product.name}的超级无敌运输大队，规模超过了许多国家的军队！`;
         }
    }

    // 2. 通用逻辑 (基于数量级)
    
    if (quantity > chinaPop) {
        return `你买的 ${product.name} 数量（${formattedQuantity}）已经超过了中国总人口！如果每人发一个，还有剩余。`;
    }
    
    if (totalCost > 1000000000000) { // 1万亿
        return `这笔消费（${formattedCost}）已经超过了世界上大多数国家的GDP！你富可敌国！`;
    }
    
    if (quantity > 1000000) { // 100万
        return `你拥有了 ${formattedQuantity} 个 ${product.name}。如果不小心倒出来，足以淹没一个大型体育场！`;
    }

    // 默认
    return `你豪掷 ${formattedCost} 一口气清空了库存，买下了 ${formattedQuantity} 个 ${product.name}！老板已经笑晕在厕所。`;
}

/**
 * 花光所有钱购买指定商品
 * @param {Object} product - 要购买的商品
 */
function spendAllOnItem(product) {
    console.log('spendAllOnItem called for:', product.name);

    // 计算可购买的最大数量
    const maxQuantity = calculateMaxQuantity(state.currentBalance, product.price);
    
    if (maxQuantity <= 0) {
        showToast('余额不足，无法购买此商品', 'error');
        return;
    }
    
    // 计算总价
    const total = product.price * maxQuantity;
    
    // 更新余额
    updateBalance(state.currentBalance - total);
    
    // 添加交易记录
    addTransaction(product, maxQuantity, total);
    
    // 直接获取 DOM 元素，确保引用有效
    const impactModal = document.getElementById('impact-modal');
    const impactTitle = document.getElementById('impact-title');
    const impactDescription = document.getElementById('impact-description');

    console.log('Impact Modal Elements:', { impactModal, impactTitle, impactDescription });

    // 显示花光效果弹窗（样式与设置弹窗一致）
    if (impactTitle && impactDescription && impactModal) {
        try {
            impactTitle.textContent = `你花光了所有钱！`;
            const impactText = generateImpactDescription(product, maxQuantity, total);
            impactDescription.textContent = impactText;

            impactModal.classList.remove('hidden');
            impactModal.style.cssText = `
                display: flex !important;
                position: fixed !important;
                z-index: 9999 !important;
                inset: 0 !important;
                opacity: 1 !important;
                visibility: visible !important;
                background-color: rgba(15, 23, 42, 0.6) !important;
                backdrop-filter: blur(8px) !important;
            `;

            console.log('Impact modal displayed with unified styling');
        } catch (err) {
            console.error('Error generating impact description:', err);
            showToast(`已花光所有钱购买 ${product.name} x ${maxQuantity}`, 'success');
        }
    } else {
        console.warn('Impact modal elements not found, falling back to toast');
        showToast(`已花光所有钱购买 ${product.name} x ${maxQuantity}`, 'success');
    }
    
    // 重新渲染商品列表
    filterProducts();
}

/**
 * 过滤商品列表
 */
function filterProducts() {
    const searchTerm = elements.searchInput ? elements.searchInput.value.toLowerCase() : '';
    const activeCategoryBtn = document.querySelector('.category-btn.active');
    const activeCategory = activeCategoryBtn ? activeCategoryBtn.dataset.category : 'all';
    
    // 克隆数组以避免修改原数组
    let filteredProducts = [...products];
    
    // 按类别过滤
    if (activeCategory !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category === activeCategory);
    }
    
    // 按搜索词过滤
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product => 
            product.name.toLowerCase().includes(searchTerm) || 
            product.description.toLowerCase().includes(searchTerm)
        );
    }
    
    // 排序
    if (currentSort === 'price-asc') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
        filteredProducts.sort((a, b) => b.price - a.price);
    }
    
    // 渲染过滤后的商品
    renderProducts(filteredProducts);
}

/**
 * 重置应用状态
 */
function resetApp() {
    // 重置状态
    state = { ...initialState };
    
    // 更新UI
    elements.currentBalance.textContent = formatCurrency(state.currentBalance);
    elements.balanceChange.textContent = '';
    
    // 清空交易记录
    renderHistory();
    
    // 更新统计信息
    updateStatistics();
    
    // 重新渲染商品列表
    filterProducts();
    
    // 显示提示
    showToast('应用已重置', 'info');
}

/**
 * 初始化应用
 */
function initApp() {
    // 加载商品数据
    products = productData;
    
    // 渲染初始UI
    elements.currentBalance.textContent = formatCurrency(state.currentBalance);
    renderProducts();
    renderHistory();
    updateStatistics();
    
    // 设置事件监听器
    setupEventListeners();
}

/**
 * 设置所有事件监听器
 */
function setupEventListeners() {
    // 重新获取排序按钮元素，防止初始化时DOM未就绪
    // 使用 document.getElementById 确保获取最新的元素
    const sortAscBtn = document.getElementById('sort-asc-btn');
    const sortDescBtn = document.getElementById('sort-desc-btn');
    
    // 更新全局引用
    elements.sortAscBtn = sortAscBtn;
    elements.sortDescBtn = sortDescBtn;

    // 重新获取花光效果弹窗元素，防止引用丢失
    elements.impactModal = document.getElementById('impact-modal');
    elements.closeImpactModal = document.getElementById('close-impact-modal');
    elements.confirmImpact = document.getElementById('confirm-impact');
    elements.impactTitle = document.getElementById('impact-title');
    elements.impactDescription = document.getElementById('impact-description');

    // 绑定关闭花光效果弹窗事件
    const closeImpactModal = () => {
        if (elements.impactModal) {
            elements.impactModal.classList.add('hidden');
            elements.impactModal.style.cssText = ''; // 清除强制样式
            // 恢复 modal-content 样式（如果有必要，但为了简单起见，清除父级即可隐藏）
        }
        const debugBanner = document.getElementById('impact-modal-debug-banner');
        if (debugBanner) {
            debugBanner.remove();
        }
    };

    if (elements.closeImpactModal) {
        elements.closeImpactModal.onclick = closeImpactModal;
    }
    
    if (elements.confirmImpact) {
        elements.confirmImpact.onclick = closeImpactModal;
    }
    
    // 点击背景关闭
    if (elements.impactModal) {
        elements.impactModal.onclick = (e) => {
            if (e.target === elements.impactModal) {
                closeImpactModal();
            }
        };
    }

    // 排序按钮 - 直接绑定新获取的元素
    if (sortAscBtn) {
        // 移除旧的监听器（如果有的话，虽然这里是闭包新定义的函数，但为了保险起见）
        const newAscBtn = sortAscBtn.cloneNode(true);
        sortAscBtn.parentNode.replaceChild(newAscBtn, sortAscBtn);
        elements.sortAscBtn = newAscBtn;
        
        newAscBtn.addEventListener('click', () => {
            console.log('Sort ASC clicked');
            if (currentSort === 'price-asc') {
                // 取消排序
                currentSort = 'default';
                newAscBtn.classList.remove('bg-white', 'text-indigo-600', 'shadow-sm');
                newAscBtn.classList.add('text-slate-500');
            } else {
                currentSort = 'price-asc';
                newAscBtn.classList.add('bg-white', 'text-indigo-600', 'shadow-sm');
                newAscBtn.classList.remove('text-slate-500');
                
                // 重置降序按钮
                if (elements.sortDescBtn) {
                    elements.sortDescBtn.classList.remove('bg-white', 'text-indigo-600', 'shadow-sm');
                    elements.sortDescBtn.classList.add('text-slate-500');
                }
            }
            filterProducts();
        });
    }

    if (sortDescBtn) {
        const newDescBtn = sortDescBtn.cloneNode(true);
        sortDescBtn.parentNode.replaceChild(newDescBtn, sortDescBtn);
        elements.sortDescBtn = newDescBtn;

        newDescBtn.addEventListener('click', () => {
            console.log('Sort DESC clicked');
            if (currentSort === 'price-desc') {
                // 取消排序
                currentSort = 'default';
                newDescBtn.classList.remove('bg-white', 'text-indigo-600', 'shadow-sm');
                newDescBtn.classList.add('text-slate-500');
            } else {
                currentSort = 'price-desc';
                newDescBtn.classList.add('bg-white', 'text-indigo-600', 'shadow-sm');
                newDescBtn.classList.remove('text-slate-500');
                
                // 重置升序按钮
                if (elements.sortAscBtn) {
                    elements.sortAscBtn.classList.remove('bg-white', 'text-indigo-600', 'shadow-sm');
                    elements.sortAscBtn.classList.add('text-slate-500');
                }
            }
            filterProducts();
        });
    }

    // 开始模拟按钮
    if (elements.startBtn && elements.initialAmount) {
        elements.startBtn.addEventListener('click', () => {
            const amount = parseFloat(elements.initialAmount.value);
            const validation = validateInitialAmount(amount);
            
            if (!validation.isValid) {
                showToast(validation.message, 'error');
                return;
            }
            
            state.initialBalance = amount;
            updateBalance(amount, true);
            
            state.transactions = [];
            renderHistory();
            
            filterProducts();
            showToast(`模拟已开始，初始金额: ${formatCurrency(amount)}`, 'success');
            state.isSimulationActive = true;
            
            const settingsModal = document.getElementById('settings-modal');
            if (settingsModal) {
                settingsModal.classList.add('hidden');
                settingsModal.style.cssText = '';
            }
        });
    }
    
    // 重置按钮
    if (elements.resetBtn && elements.resetModal) {
        elements.resetBtn.addEventListener('click', () => {
            elements.resetModal.classList.remove('hidden');
        });
    }
    
    const openSettingsBtn = document.getElementById('open-settings-btn');
    const settingsModal = document.getElementById('settings-modal');
    const closeSettingsModalBtn = document.getElementById('close-settings-modal');
    if (openSettingsBtn && settingsModal) {
        openSettingsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('open-settings-btn clicked - Force Show');
            
            // 移除 hidden 类
            settingsModal.classList.remove('hidden');
            
            // 强制应用显示样式，覆盖任何可能的冲突
            settingsModal.style.cssText = `
                display: flex !important;
                position: fixed !important;
                z-index: 9999 !important;
                inset: 0 !important;
                opacity: 1 !important;
                visibility: visible !important;
                background-color: rgba(15, 23, 42, 0.6) !important;
                backdrop-filter: blur(8px) !important;
            `;
        });
    }
    if (closeSettingsModalBtn && settingsModal) {
        closeSettingsModalBtn.addEventListener('click', () => {
            settingsModal.classList.add('hidden');
            settingsModal.style.cssText = '';
        });
    }
    if (settingsModal) {
        settingsModal.addEventListener('click', (e) => {
            if (e.target === settingsModal) {
                settingsModal.classList.add('hidden');
                settingsModal.style.cssText = '';
            }
        });
    }
    
    // 确认重置
    const confirmResetBtn = document.getElementById('confirm-reset');
    if (confirmResetBtn) {
        confirmResetBtn.addEventListener('click', () => {
            const resetModal = elements.resetModal || document.getElementById('reset-modal');
            if (resetModal) resetModal.classList.add('hidden');
            resetApp();
        });
    }
    
    // 取消重置
    const cancelResetBtn = document.getElementById('cancel-reset');
    if (cancelResetBtn) {
        cancelResetBtn.addEventListener('click', () => {
            const resetModal = elements.resetModal || document.getElementById('reset-modal');
            if (resetModal) resetModal.classList.add('hidden');
        });
    }
    
    // 全局一键花光按钮
    const spendAllBtn = document.getElementById('spend-all-btn');
    if (spendAllBtn) {
        spendAllBtn.addEventListener('click', () => {
            if (state.currentBalance <= 0) {
                showToast('余额已为零', 'warning');
                return;
            }
            
            // 筛选可购买的商品
            const affordableProducts = products.filter(product => product.price <= state.currentBalance);
            
            if (affordableProducts.length === 0) {
                showToast('没有可购买的商品', 'error');
                return;
            }
            
            // 清空并填充选择框
            const spendAllSelect = document.getElementById('spend-all-select');
            if (spendAllSelect) {
                spendAllSelect.innerHTML = '';
                affordableProducts.forEach(product => {
                    const option = document.createElement('option');
                    option.value = product.id;
                    option.textContent = `${product.name} - ${formatCurrency(product.price)}`;
                    spendAllSelect.appendChild(option);
                });
            }
            
            // 显示弹窗
            const spendAllModal = elements.spendAllModal || document.getElementById('spend-all-modal');
            if (spendAllModal) {
                spendAllModal.classList.remove('hidden');
            }
        });
    }
    
    // 确认全局一键花光
    const confirmSpendAllBtn = document.getElementById('confirm-spend-all');
    if (confirmSpendAllBtn) {
        confirmSpendAllBtn.addEventListener('click', () => {
            const spendAllSelect = document.getElementById('spend-all-select');
            const productId = parseInt(spendAllSelect.value);
            const product = products.find(p => p.id === productId);
            
            if (!product) {
                showToast('选择的商品无效', 'error');
                return;
            }
            
            // 执行花光所有钱购买
            spendAllOnItem(product);
            
            // 关闭弹窗
            const spendAllModal = elements.spendAllModal || document.getElementById('spend-all-modal');
            if (spendAllModal) spendAllModal.classList.add('hidden');
        });
    }
    
    // 取消全局一键花光
    const cancelSpendAllBtn = document.getElementById('cancel-spend-all');
    if (cancelSpendAllBtn) {
        cancelSpendAllBtn.addEventListener('click', () => {
            const spendAllModal = elements.spendAllModal || document.getElementById('spend-all-modal');
            if (spendAllModal) spendAllModal.classList.add('hidden');
        });
    }
    
    // (已移动到上方统一处理关闭逻辑，包含样式清理)
    
    // 清空历史记录
    if (elements.clearHistoryBtn) {
        elements.clearHistoryBtn.addEventListener('click', () => {
            if (state.transactions.length === 0) {
                showToast('历史记录已为空', 'info');
                return;
            }
            
            state.transactions = [];
            renderHistory();
            updateStatistics();
            showToast('历史记录已清空', 'info');
        });
    }
    
    // 搜索框
    if (elements.searchInput) {
        elements.searchInput.addEventListener('input', filterProducts);
    }
    
    // 分类按钮
    if (elements.categoryButtons) {
        elements.categoryButtons.addEventListener('click', (e) => {
            const btn = e.target.closest('.category-btn');
            if (btn) {
                // 移除所有按钮的active类
                document.querySelectorAll('.category-btn').forEach(b => {
                    b.classList.remove('active');
                });
                
                // 添加当前按钮的active类
                btn.classList.add('active');
                
                // 过滤商品
                filterProducts();
            }
        });
    }

    // 排序按钮
    // (已移动到 setupEventListeners 顶部进行更稳健的绑定)
    
    // 商品列表事件委托（处理购买、花光和卡片点击）
    if (elements.productsContainer) {
        elements.productsContainer.addEventListener('click', (e) => {
            // 查找最近的 product-card
            const card = e.target.closest('.product-card');
            if (!card) return;
            
            const productId = parseInt(card.dataset.productId);
            const product = products.find(p => p.id === productId);
            if (!product) return;
            
            const canAfford = state.currentBalance >= product.price;

            // 1. 处理 "购买" 按钮点击
            if (e.target.closest('.buy-btn')) {
                e.stopPropagation();
                if (canAfford) {
                    executeQuickPurchase(product);
                } else {
                    showToast('余额不足，无法购买此商品', 'error');
                }
                return;
            }

            // 2. 处理 "花光" 按钮点击
            if (e.target.closest('.spend-all-item-btn')) {
                e.stopPropagation();
                if (canAfford) {
                    spendAllOnItem(product);
                } else {
                    showToast('余额不足，无法购买此商品', 'error');
                }
                return;
            }

            // 3. 处理卡片整体点击（忽略按钮区域）
            // 如果点击的不是上述按钮（已经被return处理），则认为是点击卡片
            if (canAfford) {
                openPurchaseModal(product);
            } else {
                showToast('余额不足，无法购买此商品', 'error');
            }
        });
    }
    
    // 购买弹窗相关
    const closeModalBtn = document.getElementById('close-modal');
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            const modal = elements.purchaseModal || document.getElementById('purchase-modal');
            if (modal) {
                modal.classList.add('hidden');
                modal.style.display = ''; // 清除内联样式
            }
        });
    }
    
    const decreaseQuantityBtn = document.getElementById('decrease-quantity');
    if (decreaseQuantityBtn) {
        decreaseQuantityBtn.addEventListener('click', () => {
            const quantityInput = document.getElementById('quantity-input');
            if (quantityInput) {
                const currentValue = parseInt(quantityInput.value);
                if (currentValue > 1) {
                    quantityInput.value = currentValue - 1;
                    updateTotalPrice();
                }
            }
        });
    }
    
    const increaseQuantityBtn = document.getElementById('increase-quantity');
    if (increaseQuantityBtn) {
        increaseQuantityBtn.addEventListener('click', () => {
            const quantityInput = document.getElementById('quantity-input');
            if (quantityInput) {
                const currentValue = parseInt(quantityInput.value);
                quantityInput.value = currentValue + 1;
                updateTotalPrice();
            }
        });
    }
    
    const quantityInput = document.getElementById('quantity-input');
    if (quantityInput) {
        quantityInput.addEventListener('input', () => {
            let value = parseInt(quantityInput.value);
            
            // 确保数量至少为1
            if (isNaN(value) || value < 1) {
                value = 1;
                quantityInput.value = 1;
            }
            
            updateTotalPrice();
        });
    }
    
    const cancelPurchaseBtn = document.getElementById('cancel-purchase');
    if (cancelPurchaseBtn) {
        cancelPurchaseBtn.addEventListener('click', () => {
            const modal = elements.purchaseModal || document.getElementById('purchase-modal');
            if (modal) {
                modal.classList.add('hidden');
                modal.style.display = ''; // 清除内联样式
            }
        });
    }
    
    const confirmPurchaseBtn = document.getElementById('confirm-purchase');
    if (confirmPurchaseBtn) {
        console.log('Adding event listener to confirm-purchase button');
        confirmPurchaseBtn.addEventListener('click', (e) => {
            console.log('Confirm purchase clicked');
            executePurchase();
        });
    } else {
        console.error('Confirm purchase button not found in setupEventListeners');
    }
    
    // 点击弹窗背景关闭
    const purchaseModal = document.getElementById('purchase-modal');
    if (purchaseModal) {
        purchaseModal.addEventListener('click', (e) => {
            if (e.target === purchaseModal) {
                purchaseModal.classList.add('hidden');
                purchaseModal.style.display = ''; // 清除内联样式
            }
        });
    }
    
    if (elements.resetModal) {
        elements.resetModal.addEventListener('click', (e) => {
            if (e.target === elements.resetModal) {
                elements.resetModal.classList.add('hidden');
            }
        });
    }
    
    if (elements.spendAllModal) {
        elements.spendAllModal.addEventListener('click', (e) => {
            if (e.target === elements.spendAllModal) {
                elements.spendAllModal.classList.add('hidden');
            }
        });
    }

    // 富豪选择事件
    if (elements.billionaireSelect) {
        elements.billionaireSelect.addEventListener('change', (e) => {
            const value = e.target.value;
            if (value) {
                elements.initialAmount.value = value;
                // 自动触发开始模拟
                elements.startBtn.click();
            }
        });
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', initApp);
