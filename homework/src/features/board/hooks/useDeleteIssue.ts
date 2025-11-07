import { useMutation, useQueryClient } from '@tanstack/react-query';

interface DeleteIssueParams {
    issue_number: number;
}

export const useDeleteIssue = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ issue_number }: DeleteIssueParams) => {
            const res = await fetch(`/api/board?issue_number=${issue_number}`, {
                method: 'DELETE',
            });

            if (!res.ok) throw new Error('게시글 삭제 실패');
            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ predicate: (query) => query.queryKey[0] === 'boardList' });
        },
    });
};
