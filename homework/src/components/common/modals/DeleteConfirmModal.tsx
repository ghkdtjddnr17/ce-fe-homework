"use client";
import Button from "../Button";
import BaseModal from "./BaseModal";

type Props = {
    title?: string;
    message?: string;
    onConfirm: () => void;
    onCancel: () => void;
};
const DeleteConfirmModal = (
    {
        title = "게시글 삭제",
        message = "게시글을 삭제하시겠습니까?",
        onConfirm,
        onCancel,
    }: Props) => {
    return <BaseModal onClose={onCancel}>
        <div className="p-8 min-w-[420px]">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">{title}</h2>
            <p className="text-base text-gray-700 font-medium mb-8">{message}</p>
            <div className="flex justify-end gap-3">
                <Button variant="outline"
                    onClick={onCancel}
                    className="px-5 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
                >
                    취소
                </Button>
                <Button variant={"danger"}
                    onClick={onConfirm}
                    className="px-5 py-2 rounded-md bg-[#FEE500] text-[#191919] font-medium hover:brightness-95 transition"
                >
                    삭제
                </Button>
            </div>
        </div>

    </BaseModal>;
}


export default DeleteConfirmModal;