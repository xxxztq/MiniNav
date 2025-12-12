/**
 * API 调用封装
 * 用于与后端 SQLite 数据库通信
 */

const API_BASE = '/api';

/**
 * 获取所有分类
 */
export const fetchCategories = async () => {
    try {
        const response = await fetch(`${API_BASE}/categories`);
        if (!response.ok) throw new Error('Failed to fetch categories');
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        return null;
    }
};

/**
 * 保存分类
 */
export const saveCategories = async (categories) => {
    try {
        const response = await fetch(`${API_BASE}/categories`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(categories),
        });
        if (!response.ok) throw new Error('Failed to save categories');
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        return null;
    }
};

/**
 * 获取所有应用
 */
export const fetchApps = async () => {
    try {
        const response = await fetch(`${API_BASE}/apps`);
        if (!response.ok) throw new Error('Failed to fetch apps');
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        return null;
    }
};

/**
 * 保存应用
 */
export const saveApps = async (apps) => {
    try {
        const response = await fetch(`${API_BASE}/apps`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(apps),
        });
        if (!response.ok) throw new Error('Failed to save apps');
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        return null;
    }
};
