'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';

interface CreateIssueParams {
    title: string;
    body: string;
}

export const useCreateIssue = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ title, body }: CreateIssueParams) => {
            const res = await fetch('/api/board', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, body }),
            });

            if (!res.ok) throw new Error('게시글 생성 실패');
            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['boardList'], exact: false });
        },
    });
};
