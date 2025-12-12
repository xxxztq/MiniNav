/**
 * 本地存储适配器
 * 使用 chrome.storage.local 替代服务器 API
 */

const defaultData = {
    categories: [
        { id: 'default', name: '常用', order: 0, type: 'category', icon: 'folder' },
        { id: 'work', name: '工作', order: 1, type: 'category', icon: 'briefcase' },
        { id: 'study', name: '学习', order: 2, type: 'category', icon: 'book' }
    ],
    apps: [
        { id: 1, name: 'Google', url: 'https://www.google.com', icon: 'https://icon.bqb.cool/?url=https://www.google.com', categoryId: 'default', order: 0 },
        { id: 2, name: '百度', url: 'https://www.baidu.com', icon: 'https://icon.bqb.cool/?url=https://www.baidu.com', categoryId: 'default', order: 1 },
        { id: 3, name: 'GitHub', url: 'https://github.com', icon: 'https://icon.bqb.cool/?url=https://github.com', categoryId: 'work', order: 0 }
    ]
};

// 检查是否在扩展环境中
const isExtension = typeof chrome !== 'undefined' && chrome.storage;

// 获取存储
const getStorage = () => {
    if (isExtension) {
        return {
            get: (key) => new Promise((resolve) => {
                chrome.storage.local.get([key], (result) => {
                    resolve(result[key]);
                });
            }),
            set: (key, value) => new Promise((resolve) => {
                chrome.storage.local.set({ [key]: value }, resolve);
            })
        };
    } else {
        // 开发模式下使用 localStorage
        return {
            get: (key) => Promise.resolve(JSON.parse(localStorage.getItem(key) || 'null')),
            set: (key, value) => Promise.resolve(localStorage.setItem(key, JSON.stringify(value)))
        };
    }
};

const storage = getStorage();

// 初始化数据
export const initData = async () => {
    const categories = await storage.get('categories');
    const apps = await storage.get('apps');

    if (!categories) {
        await storage.set('categories', defaultData.categories);
    }
    if (!apps) {
        await storage.set('apps', defaultData.apps);
    }
};

// 获取分类
export const getCategories = async () => {
    const categories = await storage.get('categories');
    return categories || defaultData.categories;
};

// 保存分类
export const saveCategories = async (categories) => {
    await storage.set('categories', categories);
    return { success: true };
};

// 获取应用
export const getApps = async () => {
    const apps = await storage.get('apps');
    return apps || defaultData.apps;
};

// 保存应用
export const saveApps = async (apps) => {
    await storage.set('apps', apps);
    return { success: true };
};

export default {
    initData,
    getCategories,
    saveCategories,
    getApps,
    saveApps
};
