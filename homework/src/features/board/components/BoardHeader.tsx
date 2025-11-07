"use client";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import Link from "next/link";


const BoardHeader = () => {
    return (
        <div>
            <p className="font-medium text-[21px]">서비스 게시판</p>
            <div className="flex flex-1 justify-between mt-6 mb-8">
                <Input />
                <Button variant="primary">
                    <Link href={"/board/new"}> 게시글 작성</Link>
                </Button>
            </div>

        </div>);
}

export default BoardHeader;