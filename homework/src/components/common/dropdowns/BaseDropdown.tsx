"use client";
import { ReactNode, useEffect, useRef } from "react";

interface BaseDropdownProps {
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
    align?: "left" | "right";
    width?: string;
}

export default function BaseDropdown({
    isOpen,
    onClose,
    children,
    align = "right",
    width = "12rem",
}: BaseDropdownProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                onClose();
            }
        }
        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            ref={ref}
            className={`absolute ${align === "right" ? "right-0" : "left-0"
                } top-full mt-2 rounded-lg border border-gray-100 bg-white shadow-lg z-50`}
            style={{ width }}
        >
            <div className="p-2">{children}</div>
        </div>
    );
}
