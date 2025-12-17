export interface TreeNode {
    id: string;
    label: string;
    children: TreeNode[];
    isExpanded?: boolean; // UI state can lead here or be separate, keeping it here for simplicity
}

export interface TreeState {
    data: TreeNode[];
}
