"use client";
import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import { useModal } from "@/hooks/useModal";

const ModalLayer = () => {
    const { stack, closeModal, closeAll } = useModal();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        return () => setMounted(false);
    }, []);

    if (!mounted || stack.length === 0) return null;

    return createPortal(
        <div className="fixed inset-0 z-[999]">
            {/* 백드롭은 첫 번째 모달일 때만 표시 */}
            {stack.length === 1 && (
                <div
                    className="fixed inset-0 bg-black/50"
                    onClick={closeAll}
                />
            )}

            {/* FILO 순서대로 모달 렌더링 */}
            {stack.map((modal, i) => (
                <div
                    key={modal.id}
                    className="fixed inset-0 flex items-center justify-center"
                    style={{ zIndex: 1000 + i }}
                >
                    {modal.content}
                </div>
            ))}
        </div>,
        document.body
    );
};

export default ModalLayer;
