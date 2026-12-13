# Weekly search report: one-time setup

The weekly report (`npm run seo:report`) reads your Google Search Console data through a
Google Cloud **service account**: a robot account that only has read access to Search Console.
You create it once; it takes about 10 minutes.

## 1. Create a Google Cloud project

1. Go to https://console.cloud.google.com/ and sign in with the Google account that owns
   Search Console for traffodata.com.
2. Top bar → project picker → **New project**. Name it e.g. `traffodata-seo`. Create.

## 2. Turn on the Search Console API

1. With that project selected, open **APIs & Services → Library**.
2. Search for **Google Search Console API** → **Enable**.

## 3. Create the service account and its key

1. **IAM & Admin → Service accounts → Create service account**.
2. Name: `seo-report`. Skip the optional role and user steps → **Done**.
3. Open the new account → **Keys** tab → **Add key → Create new key → JSON**.
   A `.json` file downloads. Treat it like a password.
4. Copy the account's email address (looks like `seo-report@traffodata-seo.iam.gserviceaccount.com`).

## 4. Give it read access in Search Console

1. Open https://search.google.com/search-console → property **https://traffodata.com/**.
2. **Settings → Users and permissions → Add user**.
3. Paste the service account email, permission **Restricted** (read-only) → **Add**.

## 5. Put the key where the report looks for it

Move the downloaded JSON file to:

```
C:\Users\Saif Jamil\.secrets\traffodata-gsc.json
```

(Create the `.secrets` folder if needed.) Keep it **outside** the website folder so it is never
committed. To use another location, set the environment variable `GSC_KEY_FILE` to its path.

## 6. Test it

In the `goods-design-studio` folder run:

```
npm run seo:report
```

It writes `reports/seo/<date>.md`. The `reports/` folder is ignored by git.

## What runs automatically

A scheduled task in the Claude desktop app ("TRAFFODATA weekly search report") runs every
Monday at about 09:00 while the app is open. It runs the report and appends one or two
recommendations for pages to write or improve. If the app is closed on Monday, it runs the
next time the app opens.
