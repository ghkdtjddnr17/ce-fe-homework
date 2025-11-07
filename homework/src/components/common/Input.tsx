"use client";
import { useBoardStore } from "@/store/useBoardStore";
import { Search } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
type SearchInputProps = {
    placeholder?: string;
};
const Input = ({
    placeholder = "게시글 제목을 검색하세요",
}: SearchInputProps) => {
    const { setKeyword } = useBoardStore();
    const [value, setValue] = useState("");

    useEffect(() => {
        const timer = setTimeout(() => {
            setKeyword(value.trim());
        }, 400);
        return () => clearTimeout(timer);
    }, [value, setKeyword]);

    return <div className="flex items-center gap-2 w-[340px]">
        <div className="relative flex-1">
            <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={placeholder}
                className="w-full rounded-md border border-gray-300 bg-white px-10 py-2.5 text-sm text-gray-800 
                     placeholder:text-gray-400 focus:border-[--color-brand-yellow] focus:ring-1 
                     focus:ring-[--color-brand-yellow] outline-none transition"
            />
            <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
        </div>
    </div>;
}

export default Input;