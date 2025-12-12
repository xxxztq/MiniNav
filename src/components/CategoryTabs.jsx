import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Plus, X, Check, Pencil, Settings,
    Building2, Users, Code, DollarSign, Megaphone, FileText,
    Star, Folder, Globe, Briefcase, HeartPulse,
    GraduationCap, Truck, ShoppingCart, Headphones
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
    ContextMenu,
    ContextMenuTrigger,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuSeparator,
} from '@/components/ui/context-menu';
import CategoryManagerDialog from './CategoryManagerDialog';

// 图标映射
const ICON_MAP = {
    star: Star,
    building: Building2,
    users: Users,
    code: Code,
    dollar: DollarSign,
    megaphone: Megaphone,
    file: FileText,
    settings: Settings,
    folder: Folder,
    globe: Globe,
    briefcase: Briefcase,
    health: HeartPulse,
    education: GraduationCap,
    logistics: Truck,
    sales: ShoppingCart,
    support: Headphones,
};

const getIconComponent = (iconId) => ICON_MAP[iconId] || Folder;

const CategoryTabs = ({
    categories,
    setCategories,
    activeCategory,
    setActiveCategory,
    onCategoryChange,
    apps = [],
    setApps
}) => {
    const [isAddingCategory, setIsAddingCategory] = useState(false);
    const [newCategoryName, setNewCategoryName] = useState('');
    const [editingCategoryId, setEditingCategoryId] = useState(null);
    const [editingName, setEditingName] = useState('');
    const [isManagerOpen, setIsManagerOpen] = useState(false);

    const handleAddCategory = () => {
        if (newCategoryName.trim()) {
            const newCategory = {
                id: `category-${Date.now()}`,
                name: newCategoryName.trim(),
                order: categories.length,
            };
            setCategories([...categories, newCategory]);
            setActiveCategory(newCategory.id);
            setNewCategoryName('');
            setIsAddingCategory(false);
            onCategoryChange?.(newCategory.id);
        }
    };

    const handleDeleteCategory = (categoryId) => {
        // 不能删除默认分类
        if (categoryId === 'default') return;

        const newCategories = categories.filter((c) => c.id !== categoryId);
        setCategories(newCategories);

        // 如果删除的是当前激活的分类，切换到默认分类
        if (activeCategory === categoryId) {
            setActiveCategory('default');
            onCategoryChange?.('default');
        }
    };

    const handleRenameCategory = (categoryId) => {
        const category = categories.find((c) => c.id === categoryId);
        if (category) {
            setEditingCategoryId(categoryId);
            setEditingName(category.name);
        }
    };

    const handleSaveRename = () => {
        if (editingName.trim() && editingCategoryId) {
            setCategories(
                categories.map((c) =>
                    c.id === editingCategoryId ? { ...c, name: editingName.trim() } : c
                )
            );
            setEditingCategoryId(null);
            setEditingName('');
        }
    };

    const handleCancelEdit = () => {
        setEditingCategoryId(null);
        setEditingName('');
        setIsAddingCategory(false);
        setNewCategoryName('');
    };

    return (
        <div className="flex items-center justify-center gap-1 mb-2 flex-wrap">
            {categories.map((category) => (
                <ContextMenu key={category.id}>
                    <ContextMenuTrigger asChild>
                        {editingCategoryId === category.id ? (
                            <div className="flex items-center gap-1">
                                <Input
                                    type="text"
                                    value={editingName}
                                    onChange={(e) => setEditingName(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') handleSaveRename();
                                        if (e.key === 'Escape') handleCancelEdit();
                                    }}
                                    className="h-7 w-20 text-xs rounded-lg px-2"
                                    autoFocus
                                />
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6 rounded-lg"
                                    onClick={handleSaveRename}
                                >
                                    <Check className="h-3 w-3" />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6 rounded-lg"
                                    onClick={handleCancelEdit}
                                >
                                    <X className="h-3 w-3" />
                                </Button>
                            </div>
                        ) : (
                            <Button
                                variant="ghost"
                                className={`h-7 px-3 text-xs rounded-lg transition-all duration-200 flex items-center gap-1.5 ${activeCategory === category.id
                                    ? 'bg-white/30 dark:bg-white/10 text-gray-800 dark:text-white font-medium shadow-sm'
                                    : 'text-gray-600 dark:text-gray-400 hover:bg-white/20 dark:hover:bg-white/5'
                                    }`}
                                onClick={() => {
                                    setActiveCategory(category.id);
                                    onCategoryChange?.(category.id);
                                }}
                            >
                                {(() => {
                                    const IconComp = getIconComponent(category.icon);
                                    return <IconComp className="h-3 w-3" />;
                                })()}
                                {category.name}
                            </Button>
                        )}
                    </ContextMenuTrigger>
                    <ContextMenuContent className="rounded-xl shadow-lg border bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm p-1 min-w-[8rem]">
                        <ContextMenuItem
                            className="rounded-lg px-3 py-1.5 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                            onSelect={() => handleRenameCategory(category.id)}
                        >
                            <Pencil className="h-3 w-3 mr-2" />
                            重命名
                        </ContextMenuItem>
                        {category.id !== 'default' && (
                            <>
                                <ContextMenuSeparator />
                                <ContextMenuItem
                                    className="rounded-lg px-3 py-1.5 text-sm hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400"
                                    onSelect={() => handleDeleteCategory(category.id)}
                                >
                                    <X className="h-3 w-3 mr-2" />
                                    删除
                                </ContextMenuItem>
                            </>
                        )}
                    </ContextMenuContent>
                </ContextMenu>
            ))}

            {/* 添加分类按钮 */}
            {isAddingCategory ? (
                <div className="flex items-center gap-1">
                    <Input
                        type="text"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') handleAddCategory();
                            if (e.key === 'Escape') handleCancelEdit();
                        }}
                        placeholder="分类名称"
                        className="h-7 w-20 text-xs rounded-lg px-2"
                        autoFocus
                    />
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 rounded-lg"
                        onClick={handleAddCategory}
                    >
                        <Check className="h-3 w-3" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 rounded-lg"
                        onClick={handleCancelEdit}
                    >
                        <X className="h-3 w-3" />
                    </Button>
                </div>
            ) : (
                <div className="flex items-center gap-1">
                    <Button
                        variant="ghost"
                        className="h-7 px-2 text-xs rounded-lg text-gray-500 dark:text-gray-400 hover:bg-white/20 dark:hover:bg-white/5"
                        onClick={() => setIsAddingCategory(true)}
                    >
                        <Plus className="h-3 w-3 mr-1" />
                        添加
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-white/20 dark:hover:bg-white/5"
                        onClick={() => setIsManagerOpen(true)}
                        title="管理分类"
                    >
                        <Settings className="h-3.5 w-3.5" />
                    </Button>
                </div>
            )}

            <CategoryManagerDialog
                open={isManagerOpen}
                onOpenChange={setIsManagerOpen}
                categories={categories}
                setCategories={setCategories}
                activeCategory={activeCategory}
                setActiveCategory={(id) => {
                    setActiveCategory(id);
                    onCategoryChange?.(id);
                }}
                apps={apps}
                setApps={setApps}
            />
        </div>
    );
};

export default CategoryTabs;
