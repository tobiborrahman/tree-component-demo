'use client';

import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '@/lib/hooks';
import { TreeNode } from './TreeNode';
import { AddChildModal } from './AddChildModal';
import { DeleteConfirmationModal } from './DeleteConfirmationModal';
import { addNode, deleteNode } from '@/lib/features/tree/treeSlice';

export const TreeContainer: React.FC = () => {
    const treeData = useAppSelector((state) => state.tree.data);
    const dispatch = useAppDispatch();

    const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
    const [modalType, setModalType] = useState<'add' | 'delete' | null>(null);

    const handleOpenAdd = (nodeId: string) => {
        setActiveNodeId(nodeId);
        setModalType('add');
    };

    const handleOpenDelete = (nodeId: string) => {
        setActiveNodeId(nodeId);
        setModalType('delete');
    };

    const handleCloseModal = () => {
        setModalType(null);
        setActiveNodeId(null);
    };

    const handleConfirmAdd = (label: string) => {
        dispatch(addNode({ parentId: activeNodeId, label }));
    };

    const handleConfirmDelete = () => {
        if (activeNodeId) {
            dispatch(deleteNode(activeNodeId));
        }
    };

    return (
        <div className="max-w-3xl mx-auto my-12 bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
            <div className="bg-slate-50 border-b border-slate-100 px-8 py-6 flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-bold text-slate-800 tracking-tight">System Hierarchy</h2>
                    <p className="text-sm text-slate-500 mt-1">Manage organization structure and nodes</p>
                </div>
                <button
                    onClick={() => {
                        setActiveNodeId(null);
                        setModalType('add');
                    }}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shadow-sm"
                >
                    <Plus size={16} /> Add Root Node
                </button>
            </div>

            <div className="p-6 min-h-[400px]">


                {treeData.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-32 text-slate-400">
                        <p>No nodes available.</p>
                    </div>
                ) : (
                    <div className="flex flex-col gap-1">
                        {treeData.map((node) => (
                            <TreeNode
                                key={node.id}
                                node={node}
                                level={0}
                                onOpenAdd={handleOpenAdd}
                                onOpenDelete={handleOpenDelete}
                            />
                        ))}
                    </div>
                )}
            </div>

            <AddChildModal
                isOpen={modalType === 'add'}
                onClose={handleCloseModal}
                onConfirm={handleConfirmAdd}
            />

            <DeleteConfirmationModal
                isOpen={modalType === 'delete'}
                onClose={handleCloseModal}
                onConfirm={handleConfirmDelete}
            />
        </div>
    );
};
