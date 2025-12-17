'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronRight, ChevronDown, MoreHorizontal, Plus, Trash2, Folder } from 'lucide-react';
import { TreeNode as TreeNodeType } from '@/lib/features/tree/types';
import { useAppDispatch } from '@/lib/hooks';
import { toggleNode } from '@/lib/features/tree/treeSlice';
import clsx from 'clsx';

interface TreeNodeProps {
    node: TreeNodeType;
    level: number;
    onOpenAdd: (nodeId: string) => void;
    onOpenDelete: (nodeId: string) => void;
}

export const TreeNode: React.FC<TreeNodeProps> = ({ node, level, onOpenAdd, onOpenDelete }) => {
    const dispatch = useAppDispatch();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    const hasChildren = node.children && node.children.length > 0;

    const handleToggle = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (hasChildren) {
            dispatch(toggleNode(node.id));
        }
    };

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };

        if (isMenuOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isMenuOpen]);

    return (
        <div className="flex flex-col select-none">
            <div
                className={clsx(
                    "flex items-center py-3 px-2 hover:bg-blue-50 border-b border-slate-100 transition-colors duration-200 cursor-pointer group",
                )}
                style={{ paddingLeft: `${level * 20 + 8}px` }}
            >

                <div
                    onClick={handleToggle}
                    className={clsx(
                        "mr-1 p-0.5 rounded-sm cursor-pointer hover:bg-slate-200 text-slate-400 transition-colors",
                        !hasChildren && "opacity-0 cursor-default"
                    )}
                >
                    {node.isExpanded ? (
                        <ChevronDown size={14} />
                    ) : (
                        <ChevronRight size={14} />
                    )}
                </div>

                <Folder size={16} className="text-slate-900 mr-2" fill="currentColor" />

                {/* Label */}
                <span className="text-slate-700 font-medium flex-grow truncate mr-4">
                    {node.label}
                </span>

                {/* Action Menu */}
                <div className="relative" ref={menuRef}>
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className={clsx(
                            "p-1 rounded-md hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition-all opacity-0 group-hover:opacity-100",
                            isMenuOpen && "opacity-100 bg-slate-200 text-slate-600"
                        )}
                        aria-label="Options"
                    >
                        <MoreHorizontal size={18} />
                    </button>

                    {isMenuOpen && (
                        <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-slate-200 rounded-lg shadow-lg z-10 py-1 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                            <button
                                onClick={() => {
                                    setIsMenuOpen(false);
                                    onOpenAdd(node.id);
                                }}
                                className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600 flex items-center gap-2"
                            >
                                <Plus size={14} /> Add Child
                            </button>
                            <button
                                onClick={() => {
                                    setIsMenuOpen(false);
                                    onOpenDelete(node.id);
                                }}
                                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                            >
                                <Trash2 size={14} /> Delete
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {hasChildren && node.isExpanded && (
                <div className="flex flex-col">
                    {node.children.map((child) => (
                        <TreeNode
                            key={child.id}
                            node={child}
                            level={level + 1}
                            onOpenAdd={onOpenAdd}
                            onOpenDelete={onOpenDelete}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};
