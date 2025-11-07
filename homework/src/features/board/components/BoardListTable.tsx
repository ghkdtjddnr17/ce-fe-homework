"use client";

import { useRouter } from "next/navigation";
import { useBoardList, type Issue } from "../hooks/useBoardList";
import { useBoardStore } from "@/store/useBoardStore";
import BaseDropdown from "@/components/common/dropdowns/BaseDropdown";
import { Edit3, Trash2 } from "lucide-react";

import { useDropdownStore } from "@/store/useDropdownStore";
import { useDeleteIssue } from "../hooks/useDeleteIssue";
import { useModalStore } from "@/store/useModalStore";

import DeleteConfirmModal from "@/components/common/modals/DeleteConfirmModal";
import Pagination from "@/components/common/Pagination";



const BoardListTable = () => {
    const router = useRouter();
    const { setPage, page, perPage } = useBoardStore();

    const { data, isLoading, refetch } = useBoardList();
    const { mutateAsync } = useDeleteIssue()
    const { openDropdown, closeDropdown, dropdownReset } = useDropdownStore();
    const { openModal, closeModal, reset } = useModalStore();

    if (isLoading) return <p>로딩 중...</p>;
    if (!data?.list?.length) return <p>게시글이 없습니다.</p>;


    const handleMoveToDetail = (number: number) => {
        router.push(`/board/${number}`);
    }
    const handleDelete = async (issue_number: number) => {
        openModal(
            <DeleteConfirmModal onConfirm={async () => {
                try {
                    await mutateAsync({ issue_number });
                    await refetch();
                    alert("삭제(닫기) 완료");

                } catch (err) {
                    console.error(err);
                    alert("삭제 실패");

                }
                reset()
                closeDropdown();
            }} onCancel={closeModal} />
        )

    };

    const handleOpenDropdown = (e: React.MouseEvent, number: number) => {
        e.stopPropagation();
        const rect = e.currentTarget.getBoundingClientRect();
        openDropdown(
            <BaseDropdown isOpen={true} onClose={closeDropdown}>
                <button className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-50 text-sm text-gray-800" onClick={() => {
                    router.push(`/board/${number}/edit`)
                    dropdownReset()
                }}>
                    <Edit3 size={15} /> 수정
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-50 text-sm text-[#DC2626]" onClick={() => handleDelete(number)}>
                    <Trash2 size={15} /> 삭제
                </button>
            </BaseDropdown >,
            { top: rect.bottom, left: rect.left, right: rect.right }
        );
    };
    return (
        <>
            <div className="mt-6 overflow-hidden rounded-lg border border-gray-200 bg-white">
                {/* 테이블 헤더 */}
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-sm">
                        <colgroup>
                            <col className="w-16" />
                            <col />
                            <col className="w-32" />
                            <col className="w-56" />
                            <col className="w-12" />
                        </colgroup>

                        <thead className="bg-gray-50 text-gray-600">
                            <tr className="border-b border-gray-200">
                                <th className="px-4 py-3 text-center font-medium">번호</th>
                                <th className="px-4 py-3 text-left font-medium">타이틀</th>
                                <th className="px-4 py-3 text-left font-medium">작성자</th>
                                <th className="px-4 py-3 text-left font-medium">등록일시</th>
                                <th className="px-4 py-3 text-center font-medium"></th>
                            </tr>
                        </thead>

                        <tbody>
                            {data.list.map((issue: Issue, idx: number) => (
                                <tr
                                    key={issue.id}
                                    className="border-t border-gray-100 hover:bg-gray-50 cursor-pointer transition"
                                    onClick={() => handleMoveToDetail(issue.number)}
                                >

                                    <td className="px-4 py-3 text-center text-gray-700">{(page - 1) * perPage + (idx + 1)}</td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-2">
                                            <span className="inline-block h-2 w-2 rounded-full bg-brand-yellow" />
                                            <span className="block truncate text-gray-900" title={issue.title}>
                                                {issue.title}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-gray-700">{issue.user}</td>
                                    <td className="px-4 py-3 text-gray-700">{issue.created_at ? new Date(issue.created_at).toLocaleString('ko-KR') : ''}</td>

                                    <td className="relative px-4 py-3 text-center text-gray-400 cursor-pointer select-none" onClick={(e) => {
                                        e.stopPropagation()
                                        handleOpenDropdown(e, issue.number)
                                    }}>
                                        ...
                                        <div>

                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div >
            {data?.totalPages ? (
                <Pagination
                    totalPages={data.totalPages}
                    currentPage={page}
                    onPageChange={(p) => setPage(p)}
                />
            ) : null}
        </>
    );
}


export default BoardListTable;


