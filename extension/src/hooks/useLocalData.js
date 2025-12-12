import { useState, useEffect, useCallback, useRef } from 'react';
import { getCategories, saveCategories, getApps, saveApps, initData } from '@/lib/storage';

/**
 * 本地数据 Hook
 * 使用 chrome.storage.local 管理数据
 */
export function useLocalData() {
    const [categories, setCategoriesState] = useState([]);
    const [apps, setAppsState] = useState([]);
    const [loading, setLoading] = useState(true);

    const categoriesRef = useRef([]);
    const appsRef = useRef([]);

    // 初始化加载数据
    useEffect(() => {
        const loadData = async () => {
            await initData();
            const [cats, appList] = await Promise.all([getCategories(), getApps()]);
            categoriesRef.current = cats;
            appsRef.current = appList;
            setCategoriesState(cats);
            setAppsState(appList);
            setLoading(false);
        };
        loadData();
    }, []);

    // 设置分类
    const setCategories = useCallback((newCategories) => {
        const updatedCategories = typeof newCategories === 'function'
            ? newCategories(categoriesRef.current)
            : newCategories;

        categoriesRef.current = updatedCategories;
        setCategoriesState(updatedCategories);
        saveCategories(updatedCategories);
    }, []);

    // 设置应用
    const setApps = useCallback((newApps) => {
        const updatedApps = typeof newApps === 'function'
            ? newApps(appsRef.current)
            : newApps;

        appsRef.current = updatedApps;
        setAppsState(updatedApps);
        saveApps(updatedApps);
    }, []);

    return {
        categories,
        setCategories,
        apps,
        setApps,
        loading
    };
}
