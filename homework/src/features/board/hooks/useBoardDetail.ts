import { useQuery } from "@tanstack/react-query";

export const useBoardDetail = (id: number) => {
    return useQuery({
        queryKey: ["boardDetail", id],
        queryFn: async () => {

            const res = await fetch(`/api/board/${id}`, { method: "GET", cache: "no-store" });
            if (!res.ok) throw new Error("게시글을 불러오지 못했습니다.");
            return res.json();
        },
        enabled: Number.isFinite(id) && id > 0,
    });
};

