'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';

interface CreateIssueParams {
    title: string;
    body: string;
    issue_number: number;
}

export const useModifyIssue = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ title, body, issue_number }: CreateIssueParams) => {
            const res = await fetch('/api/board', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, body, issue_number }),
            });

            if (!res.ok) throw new Error('게시글 수정 실패');
            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['boardList'], exact: false });
        },
    });
};
