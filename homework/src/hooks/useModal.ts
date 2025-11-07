import { useModalStore } from "@/store/useModalStore";

export const useModal = () => {
    const { stack, openModal, closeModal, closeAll } = useModalStore();

    const isOpen = stack.length > 0;
    const topModal = stack[stack.length - 1] ?? null;

    return {
        stack,        // ✅ 스택 전체 내보냄
        topModal,     // ✅ 가장 최근 모달
        isOpen,
        openModal,
        closeModal,
        closeAll
    };
};
