const fs = require('fs');
const path = require('path');
const defaultData = require('../shared/defaultData.json');

// 数据文件路径 - 在 Docker 中会挂载到持久化卷
const DATA_DIR = process.env.DATA_PATH || path.join(__dirname, 'data');
const CATEGORIES_FILE = path.join(DATA_DIR, 'categories.json');
const APPS_FILE = path.join(DATA_DIR, 'apps.json');

// 确保数据目录存在
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

// 默认数据
const defaultCategories = defaultData.categories;
const defaultApps = defaultData.apps;

// 初始化数据文件
const initDataFiles = () => {
    if (!fs.existsSync(CATEGORIES_FILE)) {
        fs.writeFileSync(CATEGORIES_FILE, JSON.stringify(defaultCategories, null, 2));
    }
    if (!fs.existsSync(APPS_FILE)) {
        fs.writeFileSync(APPS_FILE, JSON.stringify(defaultApps, null, 2));
    }
};

// 读取 JSON 文件
const readJsonFile = (filePath, defaultValue) => {
    try {
        if (fs.existsSync(filePath)) {
            const data = fs.readFileSync(filePath, 'utf8');
            return JSON.parse(data);
        }
    } catch (error) {
        console.error(`Error reading ${filePath}:`, error);
    }
    return defaultValue;
};

// 写入 JSON 文件
const writeJsonFile = (filePath, data) => {
    try {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
        return true;
    } catch (error) {
        console.error(`Error writing ${filePath}:`, error);
        return false;
    }
};

// 初始化
initDataFiles();

// 导出数据库操作函数
module.exports = {
    // 获取所有分类
    getCategories: () => {
        return readJsonFile(CATEGORIES_FILE, defaultCategories);
    },

    // 保存分类
    saveCategories: (categories) => {
        const success = writeJsonFile(CATEGORIES_FILE, categories);
        return { success };
    },

    // 获取所有应用
    getApps: () => {
        return readJsonFile(APPS_FILE, defaultApps);
    },

    // 保存应用
    saveApps: (apps) => {
        const success = writeJsonFile(APPS_FILE, apps);
        return { success };
    }
};
