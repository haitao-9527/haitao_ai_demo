/**
 * 格式化金额为货币格式
 * @param {number} amount - 金额数值
 * @returns {string} 格式化后的货币字符串
 */
export function formatCurrency(amount) {
    return '¥' + amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
}

let toastTimer = null;

/**
 * 显示提示消息
 * @param {string} message - 提示消息内容
 * @param {string} type - 提示类型 (success, error, warning, info)
 */
export function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastIcon = document.getElementById('toast-icon');
    const toastMessage = document.getElementById('toast-message');
    
    if (!toast) return;

    if (toastTimer) {
        clearTimeout(toastTimer);
        toastTimer = null;
    }
    
    // 移除 hidden 类
    toast.classList.remove('hidden');
    
    // 确保有 toast 类
    if (!toast.classList.contains('toast')) {
        toast.classList.add('toast');
    }
    
    // 移除 show 类和旧的类型样式
    toast.classList.remove('show');
    Array.from(toast.classList).forEach(cls => {
        if (cls.startsWith('toast-') && cls !== 'toast') {
            toast.classList.remove(cls);
        }
    });
    
    // 添加类型样式
    toast.classList.add(`toast-${type}`);
    
    // 设置图标和消息
    const icons = {
        success: '✔',
        error: '✖',
        warning: '⚠',
        info: 'ℹ'
    };
    
    if (toastIcon) {
        toastIcon.textContent = icons[type] || '✔';
        toastIcon.className = 'mr-3 text-lg';
    }
    
    if (toastMessage) {
        toastMessage.textContent = message;
    }
    
    // 强制重绘
    void toast.offsetWidth;
    
    // 显示Toast
    toast.classList.add('show');
    
    // 3秒后隐藏
    toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

/**
 * 获取分类名称
 * @param {string} category - 分类标识
 * @param {Object} categoryNames - 分类名称映射对象
 * @returns {string} 分类显示名称
 */
export function getCategoryName(category, categoryNames) {
    return categoryNames[category] || category;
}

/**
 * 计算可购买的最大数量
 * @param {number} balance - 当前余额
 * @param {number} price - 商品单价
 * @returns {number} 可购买的最大数量
 */
export function calculateMaxQuantity(balance, price) {
    return Math.floor(balance / price);
}

/**
 * 验证初始金额输入
 * @param {number} amount - 输入的金额
 * @returns {Object} 验证结果 {isValid: boolean, message: string}
 */
export function validateInitialAmount(amount) {
    if (isNaN(amount) || amount < 0) {
        return { isValid: false, message: '请输入有效的初始金额' };
    }
    
    // 取消金额上限限制
    // if (amount > 999999) {
    //    return { isValid: false, message: '初始金额不能超过999,999元' };
    // }
    
    return { isValid: true, message: '' };
}

/**
 * 格式化日期时间
 * @param {Date} date - 日期对象
 * @returns {string} 格式化后的日期时间字符串
 */
export function formatDateTime(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}