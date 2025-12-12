const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3001;

// 中间件
app.use(cors());
app.use(express.json());

// API 路由

// 获取分类
app.get('/api/categories', (req, res) => {
    try {
        const categories = db.getCategories();
        res.json(categories);
    } catch (error) {
        console.error('Error getting categories:', error);
        res.status(500).json({ error: 'Failed to get categories' });
    }
});

// 保存分类
app.post('/api/categories', (req, res) => {
    try {
        const categories = req.body;
        if (!Array.isArray(categories)) {
            return res.status(400).json({ error: 'Categories must be an array' });
        }
        const result = db.saveCategories(categories);
        res.json(result);
    } catch (error) {
        console.error('Error saving categories:', error);
        res.status(500).json({ error: 'Failed to save categories' });
    }
});

// 获取应用
app.get('/api/apps', (req, res) => {
    try {
        const apps = db.getApps();
        res.json(apps);
    } catch (error) {
        console.error('Error getting apps:', error);
        res.status(500).json({ error: 'Failed to get apps' });
    }
});

// 保存应用
app.post('/api/apps', (req, res) => {
    try {
        const apps = req.body;
        if (!Array.isArray(apps)) {
            return res.status(400).json({ error: 'Apps must be an array' });
        }
        const result = db.saveApps(apps);
        res.json(result);
    } catch (error) {
        console.error('Error saving apps:', error);
        res.status(500).json({ error: 'Failed to save apps' });
    }
});

// 健康检查
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 启动服务器
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Navinocode API server running on port ${PORT}`);
});
