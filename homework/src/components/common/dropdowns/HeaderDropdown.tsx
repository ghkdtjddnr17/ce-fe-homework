"use client"

import { Check, Settings } from "lucide-react"
import BaseDropdown from "./BaseDropdown"
import { useState } from "react"
import { useViewModeStore } from "@/store/viewModeStore"

const HeaderDropdown = () => {
    const [isOpen, setIsOpen] = useState(false)
    const { viewMode, setViewMode } = useViewModeStore()

    return (
        <div className="relative inline-block">
            <button aria-label="설정" className="p-2 rounded-md text-[#737A87] hover:text-[#191919] hover:bg-[#F7F8FA] transition-all duration-150"
                onClick={() => setIsOpen(true)}>
                <Settings size={20} strokeWidth={1.8} />
            </button>
            <BaseDropdown isOpen={isOpen} onClose={() => { setIsOpen(false) }}>
                {(['list', 'card'] as const).map((mode) => (
                    <div key={mode}>
                        <button
                            onClick={() => setViewMode(mode)}
                            className={`flex items-center justify-between w-full px-3 py-2 rounded-md text-sm transition-colors ${viewMode === mode
                                ? "bg-[--color-gray-50] text-[--color-brand-black] font-medium"
                                : "text-gray-600 hover:bg-gray-50"
                                }`}
                        >
                            {`${mode === 'list' ? '리스트 보기' : '카드 보기'}`}
                            {viewMode === mode && <Check className="w-4 h-4 text-[--color-brand-yellow]" />}
                        </button>
                    </div>
                ))}
            </BaseDropdown>
        </div>
    )
}

export default HeaderDropdown
