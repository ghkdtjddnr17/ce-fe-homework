'use client';
import { useDropdownStore } from '@/store/useDropdownStore';
import { createPortal } from 'react-dom';


export default function DropdownLayer() {
    const { isOpen, content, position, closeDropdown } = useDropdownStore();

    if (!isOpen || !position) return null;

    return createPortal(
        <div
            style={{
                position: 'absolute',
                top: position.top,
                left: position.left,
                right: position.right,
                zIndex: 1,
            }}
        >
            <div onClick={(e) => e.stopPropagation()}>{content}</div>
            <div
                className="fixed inset-0"
                onClick={closeDropdown}
                style={{ background: 'transparent' }}
            />
        </div>,
        document.body
    );
}
