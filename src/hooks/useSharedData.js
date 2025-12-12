import { useState, useEffect, useCallback, useRef } from 'react';
import defaultData from '../../shared/defaultData.json';
import { fetchCategories, saveCategories, fetchApps, saveApps } from '@/lib/api';

/**
 * 自定义 Hook：从后端 API 加载和同步共享数据
 * 实现"一人修改，所有人可见"的功能
 */
export const useSharedData = () => {
    // 默认数据
    const defaultCategories = defaultData.categories;
    const defaultApps = defaultData.apps;

    // 分类数据
    const [categories, setCategories] = useState(defaultCategories);

    // 应用数据
    const [apps, setApps] = useState(defaultApps);

    // 加载状态
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // 防抖保存定时器（分类与应用各自隔离，避免互相覆盖）
    const saveCategoriesTimerRef = useRef(null);
    const saveAppsTimerRef = useRef(null);

    // 从 API 加载数据
    const loadData = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const [categoriesData, appsData] = await Promise.all([
                fetchCategories(),
                fetchApps()
            ]);

            if (categoriesData && categoriesData.length > 0) {
                setCategories(categoriesData);
            }

            if (appsData && appsData.length > 0) {
                setApps(appsData);
            }
        } catch (err) {
            console.error('Failed to load data from API:', err);
            setError(err.message);
            // API 失败时使用 localStorage 后备
            try {
                const savedCategories = localStorage.getItem('categories');
                if (savedCategories) {
                    const parsed = JSON.parse(savedCategories);
                    if (Array.isArray(parsed) && parsed.length) setCategories(parsed);
                }
                const savedApps = localStorage.getItem('apps');
                if (savedApps) {
                    const parsed = JSON.parse(savedApps);
                    if (Array.isArray(parsed) && parsed.length) setApps(parsed);
                }
            } catch { }
        } finally {
            setLoading(false);
        }
    }, []);

    // 初始加载
    useEffect(() => {
        loadData();
    }, [loadData]);

    // 保存分类到 API（防抖）
    const saveCategoriesDebounced = useCallback((newCategories) => {
        // 同时保存到 localStorage 作为后备
        localStorage.setItem('categories', JSON.stringify(newCategories));

        if (saveCategoriesTimerRef.current) {
            clearTimeout(saveCategoriesTimerRef.current);
        }

        saveCategoriesTimerRef.current = setTimeout(async () => {
            try {
                await saveCategories(newCategories);
            } catch (err) {
                console.error('Failed to save categories:', err);
            }
        }, 500);
    }, []);

    // 保存应用到 API（防抖）
    const saveAppsDebounced = useCallback((newApps) => {
        // 同时保存到 localStorage 作为后备
        localStorage.setItem('apps', JSON.stringify(newApps));

        if (saveAppsTimerRef.current) {
            clearTimeout(saveAppsTimerRef.current);
        }

        saveAppsTimerRef.current = setTimeout(async () => {
            try {
                await saveApps(newApps);
            } catch (err) {
                console.error('Failed to save apps:', err);
            }
        }, 500);
    }, []);

    // 封装 setCategories，自动保存到 API
    const updateCategories = useCallback((updater) => {
        if (typeof updater === 'function') {
            setCategories(prev => {
                const newCategories = updater(prev);
                saveCategoriesDebounced(newCategories);
                return newCategories;
            });
        } else {
            setCategories(updater);
            saveCategoriesDebounced(updater);
        }
    }, [saveCategoriesDebounced]);

    // 封装 setApps，自动保存到 API
    const updateApps = useCallback((updater) => {
        if (typeof updater === 'function') {
            setApps(prev => {
                const newApps = updater(prev);
                saveAppsDebounced(newApps);
                return newApps;
            });
        } else {
            setApps(updater);
            saveAppsDebounced(updater);
        }
    }, [saveAppsDebounced]);

    return {
        categories,
        setCategories: updateCategories,
        apps,
        setApps: updateApps,
        loading,
        error,
        reload: loadData
    };
};

export default useSharedData;
