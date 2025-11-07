import { NextResponse } from "next/server";
import { Octokit } from 'octokit';

const octokit = new Octokit({
    auth: process.env.NEXT_PUBLIC_GITHUB_PAT,
});

export async function GET(
    request: Request,
    context: { params: Promise<{ id: string }> }
) {
    const { id } = await context.params;
    const issue_number = Number(id);
    const owner = process.env.NEXT_PUBLIC_OWNER!;
    const repo = process.env.NEXT_PUBLIC_REPO!;

    if (!issue_number || issue_number <= 0) {
        return NextResponse.json({ message: "Invalid issue number" }, { status: 400 });
    }

    try {
        const res = await octokit.request("GET /repos/{owner}/{repo}/issues/{issue_number}", {
            owner,
            repo,
            issue_number
        });

        return NextResponse.json(res.data, { status: 200, headers: { 'Cache-Control': 'no-store' } });
    } catch (err: unknown) {
        console.error("??[GET /api/board/:id] Error:", err);
        return NextResponse.json({ message: "Failed to load issue detail" }, { status: 500, headers: { 'Cache-Control': 'no-store' } });
    }
}
