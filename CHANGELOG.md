# 片场 (Studio) — changes

## 0.11.7

- New icon.

## 0.11.6

- The project archive lists projects immediately after reading the folder. Each project fills in its details separately; an unreadable project shows an error on its own card.

## 0.11.5

- On phones, project settings show the existing “Set up on a computer” notice for local image and voice configuration instead of offering controls that only work on a computer.

## 0.11.4

- Market page: new screenshots of the current interface (a round with two writers on different models, points on a clip, the chat's projects) and a new main image; About (both languages) describes points on a clip and the project archive.

## 0.11.3

- A card's footer puts its history line (经过：…) on a row of its own, with 选这张 / 批注 under it on the right. On a narrow card that was not picked yet, the history line was squeezed and ran under 选这张.

## 0.11.2

- Opened outside a chat (the App's own page from the rail or the market), Studio says to open it in a chat and shows nothing else. It used to show the archive's 上传视频 / 新建工程 buttons, which did nothing there, and report an error.

## 0.11.1

- Upload review renders to the chat on submission so all members can play them; older machine-local renders require resubmission. Masters remain on the submitting machine.

## 0.11.0

- An archive of the chat's projects: Studio's own page in a chat (a new tab, `projects`, that opens no file — 打开 on Studio's card in the chat opens it) lists every card table of the chat. Each `.studio.json` is one project: nothing is moved or rewritten, an existing table is simply one of them, with its picture, what was picked, its open points and who leads it. A project opens beside the archive (the one already open is shown, never a second); 全部工程 on a table goes back.
- Videos uploaded into a project: picked (or dropped on a project in the archive) into an existing project or a new one, each file uploaded on its own — all at the same time, each with its own state. They go into the chat folder's `片场/<project>/` and each becomes a 素材 card of no round: points, notes and agents' tools work on it as on any card. A file over the platform's 25 MB limit for an App's upload is refused on its row.
- `new_project` (agents): make an empty project in a chat, no round and no lead; the people see it in the archive. `open_round`'s first call makes its table the same way.

## 0.10.0

- Points in a clip: anyone in the chat can mark a moment of a card's clip — 在此刻标注 under the player, or a time typed into 批注 — with a type (画面 / 配音 / 字幕 / 节奏 / 其他). It is a 批注 (or a reject) with a time: same table, same history. The points sit as pins on a rail under the player and in a list below it; a pin, a row or anywhere on the rail plays the clip from there. Each can be ticked 已处理.
- Agents: `note` takes `seconds` and `tag`; `points` lists a card's notes, its points first in clip order (`open: true` for the unhandled ones); `resolve` marks one handled with a line on what was done. `board` shows each note's point and how many points on a card are still open. A point is made in one place for the page and for agents (same rules: to a tenth, never past the clip's end); its tag is stored as a key (`visual` / `voice` / `subtitle` / `pace` / `other`) and shown as its word.

## 0.9.0

- App interface 25: a clip's original is opened from its session's working copy as `{ workspace: 'session:<id>' }`, read in pieces, so a clip of any size plays (the old whole-file read stopped at 25 MB).

## 0.8.0

- gugu App model v2 (App interface 24): `description` gives way to `subtitle` and `contributes.instructions`; the market page reads `store/` (about, screenshots, whats-new). The README is for the repository.

## 0.7.13

- The README (shown as the App's About page) is for people: what Studio does, what it costs and what it may access. The promo-video skill's own overview moved to `skills/promo-video/README.md`, beside the skill agents read.

## 0.7.12

- Keep one card when a new submission is retried after a timeout. New cards use a stable submission key; revisions keep their existing card identity.
- Concurrent retries preserve later revisions and remove only their own unused uploads. Cost updates do not change submission identity; media identity includes its bytes, and replay reports the card's current version.

## 0.7.11

- A card shows its model by the name in gugu's model menu (stamped on the call by gugu 0.2.58+ as `gugu/modelLabel`), falling back to the model's id.

## 0.7.10

- The card table is laid out as a review table: the brief is the table's headline with the lead's state beside it; a band above the cards says what the round waits for (待你选 · N 张方案, 已选定, 等写手交卡); a card's text is its largest part, with who wrote it and the model a line lower; a picked card is outlined with 已选 and the others step back; a card sent back says 已打回 · 等新版 with the person's note; the spine strings the stages on one line, a stage waiting for a pick lit with its number.

## 0.7.9

- Declare desktop and phone support for the human interface (App API 12).

## 0.7.8

- Add promotional artwork as the first market image; preserve the existing screenshots.

## 0.7.7

- Report the opened file name through the host title API and remove the repeated file heading. Settings Back stays inside the same tab.

## 0.7.6

- Add the Studio clapperboard icon and screenshots of the installed App to the market page.

## 0.7.5

- Opening a round and picking a card now notify the writers and lead through App file references (`refs`).
  The removed `about` argument previously prevented these messages from reaching them on current gugu.
- Requires App API 4 and gugu 0.2.55 or later, so the market offers this version only to compatible clients.
- Shorter App description and clearer interface messages.

## 0.7.4 (2026-10-14)

For gugu Beta 0.2.54-beta.77 and later (it reads files across machines and stamps a tool call's model).

- **The original plays on another computer too:** the App asks for `files:read:all-machines` instead of `files:read`,
  so a card's original film, left in the writer's working copy on the machine that made it, opens from any of the
  person's computers (read only). It is asked once, at install.
- **A card shows the model gugu runs its writer on** (`call.model`), not the model the agent says it is: `submit` has no
  `model` argument any more. A writer whose session never chose a model shows none, rather than a guess or the last
  version's.
- When the original cannot be opened, the card says so in one way: not found (the session or the file is gone), or
  what went wrong, naming the computer it is on.

## 0.7.3 (2026-10-12)

Review r5.

- **`open_round` checks everything before it writes:** a `plan` that is not a list of `{ kind, slot }` (a string, an
  object, `[null]`, a step without a kind from the list) is refused, saying the shape, before the table is made or the
  round put on it; so are `round.agents` and `round.refs` that are not lists. Before, a bad plan failed after the round
  was on the table — its writers never woken, and the lead refused the next round for want of a pick.
- A plan step on the table that is not one (the file edited by hand) is dropped instead of breaking the next round.
- **The voiced film is named by its film's hash** (`<film>-<sha8>.voiced.mp4`, as covers are): one writer voicing two
  films of one name gets two files.

## 0.7.2 (2026-10-12)

Review r4.

- **`voice` writes the voiced film into the caller's own folder** (`yourFolder`), whoever's film it voices: a writer
  voicing another's cut no longer writes over that writer's `.voiced.mp4`.
- **The narration is the fixed point:** it is laid at -16 LUFS and stays there; the film's own sound is at most
  -24 LUFS under it. The whole is never raised — only turned down when it is over -14 LUFS or its true peak over
  -1 dBTP — so a film with little said comes out quieter than -16 (before, raising the whole to -16 raised the
  narration with it: +6 dB on a 10-minute film).
- **`open_round`:** a `chat` that is not a string is refused ("211386", not 211386); the table it makes is opened in its
  chat as the lead (`{ chat, id }`), not by a bare id; a plan's slots are trimmed, and a planned step opened out of
  order leaves the plan.

## 0.7.1 (2026-10-12)

From the first rehearsal (one sentence → the lead opens rounds → writers hand in → the person picks) and review r3.

- **`open_round`:** its `chat` is a gugu-chat — gugu hands it over as the calling agent's own chat, by its id or the
  number people see, and refuses one the agent is not in; the table is made as that agent. A refused first call makes
  nothing (no empty table). A plan given with a round is the rounds after it, as given; without one, a round leaves the
  plan only when it is its first step by kind and slot.
- **Each writer's own folder:** `board` answers `yourFolder` (`studio/<the table>/<the writer's id>/`), voice samples go
  there, and the skill asks for every file of the table there — writers on one computer can share a working copy.
- **The film's own sound under the narration** is first brought down to -24 LUFS when louder (never up): the narration
  sits the same over every film, and the whole comes out at -16 LUFS.
- **On the page:** the table follows the round the lead opens; under a cent the cost has its figures ($0.00017); a
  card's marks say in words what they are; 组长 is named once; a clip's original takes its cover's place and plays; a
  card whose line breaks came escaped (`\n`) shows them as breaks.
- The App page's About is about 片场 (the bundle's README opens with it).
- Catching up on prices decides in so many words what is still owed; the page's waking of the lead is one tested rule.

## 0.7.0 (2026-10-12)

- **A lead agent opens the rounds (`open_round`).** The person says "做条 xx 的片子" in the group; the agent asked makes
  the table there (the first call: title and brief) and is its lead; each call opens one round, wakes its writers and
  may rewrite the plan of the rounds after it. The person opens rounds on the page the same way, through the same code.
- **The person's pick is the brake:** a round opens only when every earlier one has a pick or was skipped; at most 8
  rounds a table and 4 writers a round (the person can change both in the table's settings); nothing opens while the
  person has taken over.
- **On the page:** the lead and what it waits for, with 暂停组长 / 交还组长; planned rounds as dashed nodes on the
  spine; who opened each round; 跳过这一轮; the person's pick (or skip) wakes the lead.
- A 配音 round kind (voice samples).
- **Narration over the film's own sound:** `voice` keeps a film's music and effects and lowers them about 15 dB under
  the narration while a line is spoken (a short ramp in and out); a silent film gets the narration alone. Before, the
  narration replaced the film's sound.
- Prices are looked up on a clock and caught up later; a spoken line is kept only once it is a sound; a step that runs
  over its clock is killed (SIGKILL); voice samples are named by their hash in the group folder.

## 0.6.0 (2026-10-12)

- **Narration (`voice`):** a film's lines, each with the second it starts, are spoken with the voice model on the
  person's key (OpenRouter, the key pictures use; the voice is picked in the table's settings), laid on one track at
  -16 LUFS in place of the film's sound — the picture is copied, not re-encoded — as `<film>.voiced.mp4` beside it.
  A line that runs into the next is refused with how much it is over and about how many characters fit at the pace it
  was said; a line said before in the same voice is not bought again. No key, no voice: there is no placeholder.
- **Voice samples:** one line in several voices, each handed in as its own card (`submit → audio`), which plays it.
- **What the table has cost:** what `voice` and `image` pay is written on the table and summed at its top (配音 · 出图).
  `image` now takes the table (`board`) for that.

## 0.5.0 (2026-10-12)

- **Renamed from 抽卡台 to 片场 (en: Studio)**, and its ids with it: the App is `studio`, table files are
  `*.studio.json`, the skill is `skills/studio` (tools `studio__…`). This version does not open a table written as
  `.chouka.json`, and it installs beside the old App rather than over it: a table made with 抽卡台 opens only with
  抽卡台 (or after renaming the file). Nobody had it installed outside the test rigs.
- **A clip is handed in by its path alone.** submit reads it where it was made — length, size, loudness, the longest
  silence, black or white screens — and refuses one with no picture, one nobody can hear, or one longer than 10
  minutes. It makes the cover and the strip of 8 frames itself and puts them in the table's chat.
- **Why the App now asks for `files:write`:** putting that cover and strip (and, from the next version, voice samples)
  into the table's chat is the one thing it writes. The consent sheet says more than that — "Change the files of every
  chat you are in, and of the tasks on this computer" — because the platform grants files:write as one word; the App
  uses it only for those uploads, into the chat the table is in.
