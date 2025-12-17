import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TreeNode, TreeState } from './types';

// Initial state with some dummy data
const initialState: TreeState = {
    data: [
        {
            id: '1',
            label: 'Root 1',
            children: [
                {
                    id: '1-1',
                    label: 'Child 1-1',
                    children: [],
                    isExpanded: true,
                },
            ],
            isExpanded: true,
        },
        {
            id: '2',
            label: 'Root 2',
            children: [],
            isExpanded: false
        }
    ],
};

// Helper to find and update a node recursively
// This demonstrates "updating deeply nested state immutably"
const findAndAddChild = (nodes: TreeNode[], parentId: string, newChild: TreeNode): boolean => {
    for (const node of nodes) {
        if (node.id === parentId) {
            node.children.push(newChild);
            node.isExpanded = true; // Auto-expand when adding child
            return true;
        }
        if (node.children.length > 0) {
            if (findAndAddChild(node.children, parentId, newChild)) return true;
        }
    }
    return false;
};

const findAndDeleteNode = (nodes: TreeNode[], nodeIdToDelete: string): TreeNode[] => {
    return nodes.filter((node) => {
        if (node.id === nodeIdToDelete) {
            return false; // Remove this node
        }
        if (node.children.length > 0) {
            node.children = findAndDeleteNode(node.children, nodeIdToDelete);
        }
        return true; // Keep this node
    });
};

const findAndToggleNode = (nodes: TreeNode[], nodeId: string): boolean => {
    for (const node of nodes) {
        if (node.id === nodeId) {
            node.isExpanded = !node.isExpanded;
            return true;
        }
        if (node.children.length > 0) {
            if (findAndToggleNode(node.children, nodeId)) return true;
        }
    }
    return false;
}

export const treeSlice = createSlice({
    name: 'tree',
    initialState,
    reducers: {
        addNode: (state, action: PayloadAction<{ parentId: string | null; label: string }>) => {
            const { parentId, label } = action.payload;
            const newChild: TreeNode = {
                id: crypto.randomUUID(),
                label,
                children: [],
                isExpanded: false
            };

            if (parentId === null) {
                state.data.push(newChild);
                return;
            }

            // We are using Immer here (Redux Toolkit default), so we can mutate 'state' directly
            // but we still need to traverse to find the parent.
            findAndAddChild(state.data, parentId, newChild);
        },
        deleteNode: (state, action: PayloadAction<string>) => {
            const nodeId = action.payload;
            state.data = findAndDeleteNode(state.data, nodeId);
        },
        toggleNode: (state, action: PayloadAction<string>) => {
            const nodeId = action.payload;
            findAndToggleNode(state.data, nodeId);
        }
    },
});

export const { addNode, deleteNode, toggleNode } = treeSlice.actions;

export default treeSlice.reducer;
