"use client";
import { ReactNode } from "react";
import { createPortal } from "react-dom";

type Props = {
    children: ReactNode;
    onClose?: () => void;
};

const BaseModal = ({ children, onClose }: Props) => {
    const root = typeof window !== "undefined" ? document.body : null;
    if (!root) return null;

    return createPortal(
        <div className="fixed inset-0 z-[1000] flex items-center justify-center">
            <div className="relative bg-white rounded-xl shadow-2xl w-[480px] max-h-[90vh] overflow-auto">
                {children}
                <button
                    onClick={onClose}
                    className="absolute top-2 right-3 text-gray-400 hover:text-gray-600"
                >
                    ✕
                </button>
            </div>
        </div>,
        root
    );
};

export default BaseModal;
