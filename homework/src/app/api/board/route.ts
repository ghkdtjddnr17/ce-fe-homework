
import { NextResponse } from 'next/server';
import { Octokit } from 'octokit';

const octokit = new Octokit({
    auth: process.env.NEXT_PUBLIC_GITHUB_PAT,
});

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);

        const q = searchParams.get("search") ?? "";
        const page = Number(searchParams.get("page") ?? 1);
        const per_page = Number(searchParams.get("per_page") ?? 10);

        let list: any[] = [];
        let totalPages = 1;


        if (q.trim()) {
            // 🔍 검색어가 있을 때만 search/issues 사용
            const res = await octokit.request("GET /search/issues", {
                q: `${q}+repo:${process.env.NEXT_PUBLIC_OWNER!}/${process.env.NEXT_PUBLIC_REPO!}+type:issue`,
                page,
                per_page,
            });

            list = res.data.items.map((issue) => ({
                id: issue.id,
                number: issue.number,
                title: issue.title,
                user: issue.user?.login,
                created_at: issue.created_at,
                comments: issue.comments,
            }));

            totalPages = Math.ceil(res.data.total_count / per_page);
        } else {
            // 🔁 검색어 없을 때는 전체 목록
            const res = await octokit.request("GET /repos/{owner}/{repo}/issues", {
                owner: process.env.NEXT_PUBLIC_OWNER!,
                repo: process.env.NEXT_PUBLIC_REPO!,
                state: "open",
                page,
                per_page,
            });

            list = res.data.map((issue) => ({
                id: issue.id,
                number: issue.number,
                title: issue.title,
                user: issue.user?.login,
                created_at: issue.created_at,
                comments: issue.comments,
            }));

            // totalPages 추정 (GitHub Issues API는 total count 제공 X)
            totalPages = res.data.length < per_page ? page : page + 1;
        }

        return NextResponse.json({ list, totalPages }, { status: 200 });
    } catch (err) {
        console.error(err);
        return NextResponse.json(
            { message: "Failed to load issues" },
            { status: 500 }
        );
    }
}



export async function POST(request: Request) {
    try {
        const { title, body } = await request.json();

        const res = await octokit.request('POST /repos/{owner}/{repo}/issues', {
            owner: process.env.NEXT_PUBLIC_OWNER!,
            repo: process.env.NEXT_PUBLIC_REPO!,
            title,
            body,
        });


        return NextResponse.json(res.data, { status: 201 });
    } catch (err: unknown) {
        console.error(err);
        return NextResponse.json({ message: 'Failed to load issues' }, { status: 500 });
    }
}


export async function PATCH(request: Request) {
    try {
        const { title, body, issue_number } = await request.json();

        const res = await octokit.request('PATCH /repos/{owner}/{repo}/issues/{issue_number}', {
            owner: process.env.NEXT_PUBLIC_OWNER!,
            repo: process.env.NEXT_PUBLIC_REPO!,
            issue_number,
            title,
            body,
        });


        return NextResponse.json(res.data, { status: 201 });
    } catch (err: unknown) {
        console.error(err);
        return NextResponse.json({ message: 'Failed to load issues' }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    console.log('호출');
    const { searchParams } = new URL(request.url);
    const issue_number = Number(searchParams.get("issue_number"));
    console.log("🟡 [DELETE] called with issue_number:", issue_number);
    try {
        const res = await octokit.request(
            "PATCH /repos/{owner}/{repo}/issues/{issue_number}",
            {
                owner: process.env.NEXT_PUBLIC_OWNER!,
                repo: process.env.NEXT_PUBLIC_REPO!,
                issue_number,
                state: "closed",
            }
        );

        return NextResponse.json(
            { message: "Issue closed successfully", data: res.data },
            { status: 200 }
        );
    } catch (err) {
        console.error(err);
        return NextResponse.json(
            { message: "Failed to close issue", error: (err as Error).message },
            { status: 500 }
        );
    }
}