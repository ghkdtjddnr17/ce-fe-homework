"use client";

import { memo, useCallback, useMemo, useState, useTransition } from "react";
import Button from "@/components/common/Button";
import { useCreateIssue } from "../hooks/useCreateIssue";
import { useUnsavedChangePrompt } from "@/hooks/useUnsavedChangePrompt";
import { useRouter } from "next/navigation";

type Errors = { title?: string; content?: string };

type TextInputProps = {
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    error?: string;
};

const TextInput = memo(function TextInput({ value, onChange, placeholder, error }: TextInputProps) {
    return (
        <div>
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={`w-full border rounded-md px-4 py-2 text-sm outline-none transition ${error ? "border-red-500 focus:border-red-500" : "border-gray-300 focus:border-brand-black"
                    }`}
            />
            {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
        </div>
    );
});

type TextAreaProps = {
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    rows?: number;
    error?: string;
};

const TextArea = memo(function TextArea({ value, onChange, placeholder, rows = 10, error }: TextAreaProps) {
    return (
        <div>
            <textarea
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                rows={rows}
                className={`w-full border rounded-md px-4 py-3 text-sm outline-none resize-none transition ${error ? "border-red-500 focus:border-red-500" : "border-gray-300 focus:border-brand-black"
                    } resize-y`}
            />
            {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
        </div>
    );
});

const BoardCreate = () => {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [errors, setErrors] = useState<Errors>({});
    const router = useRouter();
    const { mutate } = useCreateIssue();
    const handleTitleChange = useCallback((v: string) => {
        setTitle(v);
    }, []);

    const handleSubmit = useCallback(
        (e: React.FormEvent) => {
            e.preventDefault();

            const newErrors: Errors = {};
            if (!title.trim()) newErrors.title = "제목을 입력해 주세요.";
            if (!content.trim()) newErrors.content = "내용을 입력해 주세요.";

            setErrors(newErrors);

            if (Object.keys(newErrors).length === 0) {
                mutate({ title, body: content });
                setTitle('');
                setContent('');
                router.push("/board");
            }
        },
        [title, content, router, mutate]
    );

    return (
        <div className="w-full bg-gray-25 min-h-[calc(100vh-4rem)] p-8">
            <div className="bg-white border border-gray-200 shadow-sm rounded-lg p-6">
                <h2 className="text-lg font-semibold text-brand-black mb-6">게시글 등록</h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <TextInput
                        value={title}
                        onChange={handleTitleChange}
                        placeholder="게시글 제목을 입력해 주세요."
                        error={errors.title}
                    />

                    <TextArea
                        value={content}
                        onChange={setContent}
                        placeholder="게시글 내용을 입력해 주세요."
                        rows={10}
                        error={errors.content}
                    />

                    <div className="flex justify-end mt-4">
                        <Button type="submit" variant="primary">
                            등록하기
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BoardCreate;
