#!/usr/bin/env bash
# Publishes what game-submissions.mjs prepared: one rolling branch + PR, and one comment per outcome on each issue.
# Needs: git, gh (GH_TOKEN set), jq, and the working tree already holding the edited files.
set -euo pipefail
RESULT="${1:?usage: publish-game-submissions.sh result.json}"
BRANCH="bot/game-submissions"
TMP="${RUNNER_TEMP:-/tmp}"
REPO="${GITHUB_REPOSITORY:?}"

added=$(jq '.added | length' "$RESULT")
existing=$(gh pr list --head "$BRANCH" --state open --json number --jq '.[0].number // empty')
PR=""

if [ "$added" -gt 0 ]; then
  git config user.name "github-actions[bot]"
  git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
  git checkout -B "$BRANCH"
  git add game_ids.json app.html CHANGELOG.md
  git commit -q -m "$(jq -r .prTitle "$RESULT")" -m "Added automatically from the open game submission issues."
  git push --force origin "$BRANCH"
  title=$(jq -r .prTitle "$RESULT"); jq -r .prBody "$RESULT" > "$TMP/pr-body.md"
  if [ -n "$existing" ]; then
    gh pr edit "$existing" --title "$title" --body-file "$TMP/pr-body.md"; PR="$existing"
  else
    if ! url=$(gh pr create --base main --head "$BRANCH" --title "$title" --body-file "$TMP/pr-body.md"); then
      echo "::error::Could not open the pull request. In the repo go to Settings > Actions > General > Workflow permissions, choose 'Read and write permissions' and tick 'Allow GitHub Actions to create and approve pull requests'."
      exit 1
    fi
    PR=$(printf '%s' "$url" | grep -o '[0-9]*$')
  fi
  echo "PR #$PR is up to date."
elif [ -n "$existing" ]; then
  gh pr close "$existing" --delete-branch --comment "Nothing left to add: the open submissions are already handled, so I'm closing this."
fi

# One comment per outcome per issue (a hidden marker stops repeats when the workflow runs again).
jq -c '.actions[]' "$RESULT" | while read -r a; do
  n=$(jq -r .issue <<<"$a"); marker=$(jq -r .marker <<<"$a"); body=$(jq -r .body <<<"$a"); close=$(jq -r '.close // false' <<<"$a")
  if [[ "$body" == *'{{PR}}'* ]]; then [ -n "$PR" ] || continue; body="${body//\{\{PR\}\}/$PR}"; fi
  tag="<!-- game-bot:$marker -->"
  if gh api "repos/$REPO/issues/$n/comments" --paginate --jq '.[].body' | grep -qF -- "$tag"; then continue; fi
  printf '%s\n\n%s\n' "$body" "$tag" > "$TMP/comment.md"
  gh issue comment "$n" --body-file "$TMP/comment.md"
  if [ "$close" = "true" ]; then gh issue close "$n" --reason completed; fi
done
