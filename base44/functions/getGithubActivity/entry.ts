import { createClientFromRequest } from 'npm:@base44/sdk@0.8.51';

// Fetches the builder's live GitHub repos (sorted by most recent push) and the
// latest commit timestamp for each, so the Network station always reflects
// current repository activity. Uses the shared GitHub connector token.
export default async function(req) {
  try {
    const base44 = createClientFromRequest(req);
    const { accessToken } = await base44.asServiceRole.connectors.getConnection("github");

    const headers = {
      "Authorization": `Bearer ${accessToken}`,
      "Accept": "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "AKM-Portfolio-App",
    };

    // Fetch repos sorted by most recent push, top 6
    const repoRes = await fetch(
      "https://api.github.com/user/repos?sort=pushed&direction=desc&per_page=6&type=owner",
      { headers }
    );
    if (!repoRes.ok) {
      const errBody = await repoRes.text().catch(() => "");
      return Response.json({ error: "GitHub API error", status: repoRes.status, detail: errBody.substring(0, 300) }, { status: 502 });
    }
    const repos = await repoRes.json();

    // For each repo, fetch the latest commit
    const enriched = await Promise.all(
      repos.map(async (r) => {
        try {
          const commitRes = await fetch(
            `https://api.github.com/repos/${r.full_name}/commits?per_page=1`,
            { headers }
          );
          let lastCommit = null;
          if (commitRes.ok) {
            const commits = await commitRes.json();
            if (commits.length) {
              lastCommit = {
                message: commits[0].commit.message.split("\n")[0],
                date: commits[0].commit.committer.date,
                sha: commits[0].sha.substring(0, 7),
              };
            }
          }
          return {
            name: r.name,
            fullName: r.full_name,
            url: r.html_url,
            description: r.description,
            language: r.language,
            stars: r.stargazers_count,
            updatedAt: r.updated_at,
            pushedAt: r.pushed_at,
            lastCommit,
          };
        } catch {
          return {
            name: r.name,
            fullName: r.full_name,
            url: r.html_url,
            description: r.description,
            language: r.language,
            stars: r.stargazers_count,
            updatedAt: r.updated_at,
            pushedAt: r.pushed_at,
            lastCommit: null,
          };
        }
      })
    );

    return Response.json({ repos: enriched, fetchedAt: new Date().toISOString() });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}