# Editing portfolio videos

Edit projects in the [Projects table](https://airtable.com/appwkIprRtZWkDldP/tbleu9cMzwlJOVQuO/viwoBXzZ6RN55dFMV). Use the EN and FR fields for project copy. The site falls back to English when a French translation is blank. No other translations are included in the exported catalog.

The copy review in `scripts/reviewed-project-copy.json` applies only while a field matches the version that was reviewed. Editing or clearing that field in Airtable takes precedence on the next sync.

- Use a Vimeo watch or embed URL. For an unlisted video, keep its privacy hash. A Vimeo Review link belongs to the review workflow and is not an embed URL.
- For a project, set **Technique** to **Motion**, **AI** or **Hybrid**. Hybrid projects appear in both galleries. Each gallery sorts by **Order** (lowest first), independently of the visible table sort. Blank values appear last; tied values keep their Airtable view order. **Featured** does not change this ordering.
- Use **Published** to show or hide a project. Drafts are excluded from the generated site. Deleting a record also removes it from the next successful build.
- To manage the hero reel, set **Content Type** to **Showreel** on one published row with a Vimeo URL.

## Local verification and publishing

1. In [Airtable’s token settings](https://airtable.com/create/tokens), create a personal access token with `data.records:read` and access to **Alex Portfolio CMS** only.
2. From the site directory, supply `AIRTABLE_TOKEN` to the process environment and run `node scripts/sync-airtable.mjs --check` to validate the live records. Run it without `--check` to regenerate the local `data/videos.json`, then serve the directory over HTTP and review it.
3. Before replacing the old public site, confirm the local preview. In the GitHub repository, save the token as the Actions repository secret `AIRTABLE_TOKEN` and select **GitHub Actions** as the Pages publishing source.
4. Once this version is on the default branch, run **Sync Airtable and publish portfolio** in Actions. The same workflow runs every two hours after that. GitHub may delay a scheduled run.

The workflow builds a static catalog containing only published rows. It uses the token on the runner and uploads only the website and generated catalog. A failed sync stops the deployment and keeps the previous public version.
