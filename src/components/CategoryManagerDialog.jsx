import React, { useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
    Trash2, Plus, ChevronUp, ChevronDown, Pencil, Check, X,
    Building2, Users, Code, DollarSign, Megaphone, FileText,
    Settings, Star, Folder, Globe, Briefcase, HeartPulse,
    GraduationCap, Truck, ShoppingCart, Headphones
} from 'lucide-react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";

// 可选图标列表
const CATEGORY_ICONS = [
    { id: 'star', icon: Star, label: '常用' },
    { id: 'building', icon: Building2, label: '总部' },
    { id: 'users', icon: Users, label: '人力' },
    { id: 'code', icon: Code, label: '技术' },
    { id: 'dollar', icon: DollarSign, label: '财务' },
    { id: 'megaphone', icon: Megaphone, label: '市场' },
    { id: 'file', icon: FileText, label: '文档' },
    { id: 'settings', icon: Settings, label: '运维' },
    { id: 'folder', icon: Folder, label: '项目' },
    { id: 'globe', icon: Globe, label: '国际' },
    { id: 'briefcase', icon: Briefcase, label: '商务' },
    { id: 'health', icon: HeartPulse, label: '健康' },
    { id: 'education', icon: GraduationCap, label: '培训' },
    { id: 'logistics', icon: Truck, label: '物流' },
    { id: 'sales', icon: ShoppingCart, label: '销售' },
    { id: 'support', icon: Headphones, label: '客服' },
];

// 根据图标ID获取图标组件
const getIconComponent = (iconId) => {
    const iconDef = CATEGORY_ICONS.find(i => i.id === iconId);
    return iconDef ? iconDef.icon : Folder;
};

const CategoryManagerDialog = ({
    open,
    onOpenChange,
    categories,
    setCategories,
    activeCategory,
    setActiveCategory,
    apps = [],
    setApps
}) => {
    const [newCategoryName, setNewCategoryName] = useState('');
    const [newCategoryType, setNewCategoryType] = useState('category'); // 'department' | 'category'
    const [newCategoryIcon, setNewCategoryIcon] = useState('folder');
    const [editingId, setEditingId] = useState(null);
    const [editName, setEditName] = useState('');
    const [editType, setEditType] = useState('category');
    const [editIcon, setEditIcon] = useState('folder');

    // 按 order 排序显示
    const sortedCategories = [...categories].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

    const handleAdd = () => {
        if (!newCategoryName.trim()) return;
        const maxOrder = categories.reduce((max, c) => Math.max(max, c.order ?? 0), -1);
        const newCategory = {
            id: `category-${Date.now()}`,
            name: newCategoryName.trim(),
            type: newCategoryType,
            icon: newCategoryIcon,
            order: maxOrder + 1
        };
        setCategories([...categories, newCategory]);
        setNewCategoryName('');
        setNewCategoryType('category');
        setNewCategoryIcon('folder');
    };

    const handleDelete = (id) => {
        if (id === 'default') return; // Protect default category

        // 迁移该分类下的应用到默认分类
        if (setApps && apps.length > 0) {
            setApps(apps.map(app =>
                app.categoryId === id ? { ...app, categoryId: 'default' } : app
            ));
        }

        const updated = categories.filter(c => c.id !== id);
        setCategories(updated);
        if (activeCategory === id) {
            setActiveCategory('default');
        }
    };

    const handleMoveUp = (index) => {
        if (index <= 0) return;
        const newCategories = [...sortedCategories];
        // 交换 order 值
        const currentOrder = newCategories[index].order ?? index;
        const prevOrder = newCategories[index - 1].order ?? (index - 1);
        newCategories[index] = { ...newCategories[index], order: prevOrder };
        newCategories[index - 1] = { ...newCategories[index - 1], order: currentOrder };
        setCategories(newCategories);
    };

    const handleMoveDown = (index) => {
        if (index >= sortedCategories.length - 1) return;
        const newCategories = [...sortedCategories];
        // 交换 order 值
        const currentOrder = newCategories[index].order ?? index;
        const nextOrder = newCategories[index + 1].order ?? (index + 1);
        newCategories[index] = { ...newCategories[index], order: nextOrder };
        newCategories[index + 1] = { ...newCategories[index + 1], order: currentOrder };
        setCategories(newCategories);
    };

    const startEdit = (category) => {
        setEditingId(category.id);
        setEditName(category.name);
        setEditType(category.type || 'category');
        setEditIcon(category.icon || 'folder');
    };

    const saveEdit = () => {
        if (!editName.trim()) return;
        const updated = categories.map(c =>
            c.id === editingId ? { ...c, name: editName.trim(), type: editType, icon: editIcon } : c
        );
        setCategories(updated);
        setEditingId(null);
        setEditType('category');
        setEditIcon('folder');
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditName('');
        setEditType('category');
        setEditIcon('folder');
    };

    // 获取分类下的应用数量
    const getAppCount = (categoryId) => {
        return apps.filter(app => (app.categoryId || 'default') === categoryId).length;
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>分类管理</DialogTitle>
                </DialogHeader>

                {/* 添加新分类表单 */}
                <div className="space-y-3 my-3 p-3 bg-secondary/10 rounded-lg border border-border/50">
                    <div className="flex gap-2">
                        {/* 类型选择 */}
                        <Select value={newCategoryType} onValueChange={setNewCategoryType}>
                            <SelectTrigger className="w-[100px]">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="department">
                                    <span className="flex items-center gap-1">
                                        <Building2 className="h-3 w-3" /> 部门
                                    </span>
                                </SelectItem>
                                <SelectItem value="category">
                                    <span className="flex items-center gap-1">
                                        <Folder className="h-3 w-3" /> 分类
                                    </span>
                                </SelectItem>
                            </SelectContent>
                        </Select>

                        {/* 图标选择 */}
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button variant="outline" size="icon" className="shrink-0">
                                    {(() => {
                                        const IconComp = getIconComponent(newCategoryIcon);
                                        return <IconComp className="h-4 w-4" />;
                                    })()}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-2" align="start">
                                <div className="grid grid-cols-4 gap-1">
                                    {CATEGORY_ICONS.map(({ id, icon: Icon, label }) => (
                                        <Button
                                            key={id}
                                            variant={newCategoryIcon === id ? "secondary" : "ghost"}
                                            size="icon"
                                            className="h-8 w-8"
                                            onClick={() => setNewCategoryIcon(id)}
                                            title={label}
                                        >
                                            <Icon className="h-4 w-4" />
                                        </Button>
                                    ))}
                                </div>
                            </PopoverContent>
                        </Popover>

                        {/* 名称输入 */}
                        <Input
                            placeholder={newCategoryType === 'department' ? '部门名称...' : '分类名称...'}
                            value={newCategoryName}
                            onChange={(e) => setNewCategoryName(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                            className="flex-1"
                        />
                        <Button onClick={handleAdd} size="icon">
                            <Plus className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                <ScrollArea className="h-[300px] pr-4">
                    <div className="space-y-2">
                        {sortedCategories.map((category, index) => (
                            <div
                                key={category.id}
                                className="flex items-center gap-2 p-2 bg-secondary/20 rounded-lg border border-transparent hover:border-border transition-colors group"
                            >
                                {/* 排序按钮 */}
                                <div className="flex flex-col gap-0.5">
                                    <Button
                                        size="icon"
                                        variant="ghost"
                                        className="h-4 w-4 p-0"
                                        onClick={() => handleMoveUp(index)}
                                        disabled={index === 0}
                                    >
                                        <ChevronUp className="h-3 w-3" />
                                    </Button>
                                    <Button
                                        size="icon"
                                        variant="ghost"
                                        className="h-4 w-4 p-0"
                                        onClick={() => handleMoveDown(index)}
                                        disabled={index === sortedCategories.length - 1}
                                    >
                                        <ChevronDown className="h-3 w-3" />
                                    </Button>
                                </div>

                                {editingId === category.id ? (
                                    <div className="flex-1 flex gap-2 items-center">
                                        {/* 编辑时的图标选择 */}
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <Button variant="outline" size="icon" className="shrink-0 h-8 w-8">
                                                    {(() => {
                                                        const IconComp = getIconComponent(editIcon);
                                                        return <IconComp className="h-4 w-4" />;
                                                    })()}
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-2" align="start">
                                                <div className="grid grid-cols-4 gap-1">
                                                    {CATEGORY_ICONS.map(({ id, icon: Icon, label }) => (
                                                        <Button
                                                            key={id}
                                                            variant={editIcon === id ? "secondary" : "ghost"}
                                                            size="icon"
                                                            className="h-8 w-8"
                                                            onClick={() => setEditIcon(id)}
                                                            title={label}
                                                        >
                                                            <Icon className="h-4 w-4" />
                                                        </Button>
                                                    ))}
                                                </div>
                                            </PopoverContent>
                                        </Popover>
                                        <Input
                                            value={editName}
                                            onChange={(e) => setEditName(e.target.value)}
                                            className="h-8 flex-1"
                                            autoFocus
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') saveEdit();
                                                if (e.key === 'Escape') cancelEdit();
                                            }}
                                        />
                                        <Button size="icon" variant="ghost" className="h-8 w-8" onClick={saveEdit}>
                                            <Check className="h-4 w-4 text-green-500" />
                                        </Button>
                                        <Button size="icon" variant="ghost" className="h-8 w-8" onClick={cancelEdit}>
                                            <X className="h-4 w-4 text-red-500" />
                                        </Button>
                                    </div>
                                ) : (
                                    <>
                                        {/* 显示图标 */}
                                        <div className={`shrink-0 w-7 h-7 rounded-md flex items-center justify-center ${category.type === 'department'
                                                ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                                                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                                            }`}>
                                            {(() => {
                                                const IconComp = getIconComponent(category.icon);
                                                return <IconComp className="h-4 w-4" />;
                                            })()}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-medium leading-none truncate">
                                                    {category.name}
                                                </span>
                                                {category.type === 'department' && (
                                                    <span className="shrink-0 text-[10px] px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                                                        部门
                                                    </span>
                                                )}
                                            </div>
                                            <span className="text-xs text-muted-foreground">
                                                {getAppCount(category.id)} 个应用
                                            </span>
                                        </div>
                                        <Button
                                            size="icon"
                                            variant="ghost"
                                            className="h-8 w-8 opacity-0 group-hover:opacity-100 hover:bg-background"
                                            onClick={() => startEdit(category)}
                                        >
                                            <Pencil className="h-4 w-4" />
                                        </Button>
                                        {category.id !== 'default' && (
                                            <Button
                                                size="icon"
                                                variant="ghost"
                                                className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                                                onClick={() => handleDelete(category.id)}
                                                title="删除分类（应用将移至常用）"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        )}
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                </ScrollArea>

                <p className="text-xs text-muted-foreground mt-2">
                    提示：删除分类时，该分类下的应用将自动移至"常用"分类
                </p>

                <DialogFooter className="mt-4">
                    <Button variant="outline" onClick={() => onOpenChange(false)}>
                        关闭
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default CategoryManagerDialog;

