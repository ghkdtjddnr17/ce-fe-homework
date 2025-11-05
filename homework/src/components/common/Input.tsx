import { Search } from "lucide-react";

const Input = () => {
    return <div className="flex items-center gap-2 w-[340px]">
        <div className="relative flex-1">
            <input
                type="text"
                placeholder="검색어를 입력하세요"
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