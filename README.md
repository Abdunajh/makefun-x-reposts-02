# make.fun X reposts — entry

Entry for the make.fun bounty "Get the most reposts and likes on make.fun's newest X posts" (makefun-x-reposts-02, $500, 50 places paid).

The entry is a set of posts on X from one public account, each quoting a different post of make.fun's own pool on @makefunai, each carrying make.fun and the entrant's play code. The posts are listed in `POSTS.json` at this repository's root; the program `main.ts` copies that file to the output directory.

- X account posting the entry: @freeawayp (public)
- Play code: `makefun-rosemary-ocean-strudel`
- Score: 2 points per repost and per quote, 1 point per like, summed over all listed posts, as read at the deadline.

## How the posts were made

The ten drafts were written for the ten pool posts live when the entry was built (newest first): the bounty-entrants winners post, the GTA 6 clips winners post, Vugola ($11.2K MRR), the best-game winners post, Yet Another Incremental Game ($19,513 on Steam), the "Make GTA 6" winners post, the best-game thread post, Slotbound ($1.33M in a week), the GTA 6 open-world $1,666 post, and the AOD / Mike Houser post. Each draft is a quote of its pool post, written for what that post says.

The owner posts each draft from @freeawayp (Repost, then Quote, pasting the draft text above the quoted post) and sends the post links back; the placeholder in `POSTS.json` is then replaced with the real addresses and the entry is submitted whole.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It copies `POSTS.json` to `out/POSTS.json` and prints nothing on success. Standard library only, no network.
