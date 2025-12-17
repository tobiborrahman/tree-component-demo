'use client';

import React, { useState, useEffect } from 'react';

interface AddChildModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (label: string) => void;
}

export const AddChildModal: React.FC<AddChildModalProps> = ({ isOpen, onClose, onConfirm }) => {
    const [label, setLabel] = useState('');

    useEffect(() => {
        if (isOpen) {
            setLabel('');
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (label.trim()) {
            onConfirm(label.trim());
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
            <div
                className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="px-6 py-4 border-b border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-800">Add Child Node</h3>
                </div>

                <form onSubmit={handleSubmit} className="p-6">
                    <div className="mb-4">
                        <label htmlFor="label" className="block text-sm font-medium text-gray-600 mb-2">
                            Node Label
                        </label>
                        <input
                            id="label"
                            type="text"
                            autoFocus
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-300"
                            placeholder="Enter node name..."
                            value={label}
                            onChange={(e) => setLabel(e.target.value)}
                        />
                    </div>

                    <div className="flex justify-end gap-3 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={!label.trim()}
                            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Add Node
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
