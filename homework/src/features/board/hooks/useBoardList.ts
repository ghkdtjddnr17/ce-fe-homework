import { useQuery } from "@tanstack/react-query";
import { useBoardStore } from "@/store/useBoardStore";

export type Issue = {
  id: number;
  number: number;
  title: string;
  user: string;
  created_at: string;
  comments?: number;
};

export type BoardListResponse = {
  list: Issue[];
  totalPages: number;
};

export const useBoardList = () => {
  const { keyword, page, perPage } = useBoardStore();

  return useQuery<BoardListResponse>({
    queryKey: ["boardList", keyword, page],
    queryFn: async () => {
      const params = new URLSearchParams({
        page: page.toString(),
        per_page: perPage.toString(),
      });

      if (keyword.trim()) {
        params.append("search", keyword.trim());
      }

      const res = await fetch(`/api/board?${params.toString()}`, {
        method: "GET",
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error("게시글 목록을 불러오는데 실패했습니다.");
      }

      return res.json();
    },
    staleTime: 10_000,
    retry: 1,
  });
};
