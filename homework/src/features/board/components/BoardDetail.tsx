"use client";

import Button from "@/components/common/Button";
import Link from "next/link";
import { MoreVertical, Edit3, Trash2, ArrowLeft } from "lucide-react";
import { useState } from "react";
import BaseDropdown from "@/components/common/dropdowns/BaseDropdown";
import { useModalStore } from "@/store/useModalStore";
import { useDeleteIssue } from "../hooks/useDeleteIssue";
import DeleteConfirmModal from "@/components/common/modals/DeleteConfirmModal";
import { useBoardDetail } from "../hooks/useBoardDetail";
import { useParams, useRouter } from "next/navigation";

export default function BoardDetail() {
    const [open, setOpen] = useState(false);
    const params = useParams();
    const router = useRouter();
    const { openModal, closeModal } = useModalStore();

    const { mutateAsync } = useDeleteIssue()
    const issue_number = Number(params.id);
    const { data, isLoading } = useBoardDetail(params?.id ? issue_number : 0);

    if (isLoading) return <p>로딩 중...</p>;


    const handleDelete = async (issue_number: number) => {
        openModal(
            <DeleteConfirmModal onConfirm={async () => {
                try {
                    await mutateAsync({ issue_number });
                    alert("삭제 완료");

                } catch (err) {
                    console.error(err);
                    alert("삭제 실패");

                }

                router.push("/board");
                closeModal();
            }} onCancel={closeModal} />
        )

    };

    return (
        <div className="w-full bg-gray-25 min-h-[calc(100vh-4rem)] p-8 ">
            <div className="bg-white border border-gray-200 shadow-sm rounded-lg p-6 ">
                <header className="flex justify-between items-start mb-6">
                    <div>
                        <h2 className="text-lg font-semibold text-brand-black">{data?.title ?? "타이틀"}</h2>
                        <p className="text-sm text-gray-600 mt-1">{data?.user?.login ?? "작성자"} | {data?.created_at ? new Date(data.created_at).toLocaleString('ko-KR') : ''}</p>
                    </div>

                    <div className="relative">
                        <button
                            onClick={() => setOpen(true)}
                            className="p-2 rounded-md hover:bg-gray-50"
                            aria-label="게시글 메뉴"
                        >
                            <MoreVertical size={18} className="text-gray-600" />
                        </button>
                        <BaseDropdown isOpen={open} onClose={() => setOpen(false)}>
                            <button className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-50 text-sm text-gray-800" onClick={() => router.push(`/board/${issue_number}/edit`)}>
                                <Edit3 size={15} /> 수정
                            </button>
                            <button className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-50 text-sm text-[#DC2626]" onClick={() => handleDelete(Number(params.id))}>
                                <Trash2 size={15} /> 삭제
                            </button>
                        </BaseDropdown>
                    </div>
                </header>
                <hr className="border--gray-200 mb-6" />
                <article className="text-gray-950 whitespace-pre-wrap leading-relaxed text-[15px]">{data?.body ?? ""}</article>
                <footer className="flex justify-end mt-8">
                    <Button variant="outline" size="md" className="flex items-center gap-2">
                        <Link href="/board">목록</Link>
                    </Button>

                </footer>
            </div>
        </div>
    );
}

