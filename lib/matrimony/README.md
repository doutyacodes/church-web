# Matrimony

The pages under `/matrimony` and `/admin`. They follow the look of the home page. `Frame.tsx` is the bar under the site's header, `Layouts.tsx` holds the page layouts and `ui.tsx` the buttons, fields and cards. Data is kept in a MySQL database and photos in a folder on the hosting.

## Set up

1. Put the settings below in `.env.local`, and in the settings of the live site.
2. `npm run db:setup` creates the tables. Run it again after an update; it only adds what is new.
3. `npm run db:admin` adds an admin, or gives one a new password. Admins log in at `/admin/login`.
4. `npm run db:test-account` adds a login with both tests done and eight sample members to match with. The email and password are saved in `.data/test-account.txt`. `npm run db:remove-test-account` removes them all.

Every command works on the database named in `.env.local`.

| Setting | What it is |
| --- | --- |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | The database |
| `MATRIMONY_SECRET` | Encrypts identity documents, at least 32 random characters. Use the same value everywhere and keep a copy: without it the documents cannot be opened |
| `MATRIMONY_UPLOAD_URL` | Address of `upload.php` on the hosting |
| `MATRIMONY_PHOTO_URL` | Address of its `images` folder |
| `MATRIMONY_UPLOAD_KEY` | The key in `config.php` next to `upload.php` |

## Photos

While the two addresses are empty, photos are saved in `.data/photos`. That is fine on your own computer, but a host such as Vercel forgets those files, so the live site needs the script:

1. Upload the folder `hosting/matrimony-photos`, with its hidden `.htaccess` files, to the hosting.
2. Check that `config.php` is there. If not, copy `config.example.php` and put in a long random key.
3. Fill in the three settings above, for example `https://example.com/matrimony-photos/upload.php` and `https://example.com/matrimony-photos/images`.

Choose the place before members add photos. Photos already saved in one place do not move to the other.

A photo goes from the browser to this site, which checks the login, resizes it, removes hidden data such as the location, and passes it on. Only this site knows the key, so nobody else can use the script. A removed photo is deleted from the hosting too.

## Rules to keep

- Parents and children are never called groom or bride.
- Only the person themselves can take the tests, send or answer requests, and chat. Parents can see matches, search and shortlist. They never see requests, chats or answers.
- Every function in `server/` checks the login and role itself, because actions can be called without opening a page.
- What is behind the tests stays in `server/scoring.ts`. Pages only get plain descriptions and percentages, and never name the method.
- When either person gave an answer the other marked as a deal-breaker, those two never see each other in matches, shortlists or by link, and cannot send a request.
- Unverified profiles stay in the matches, with a label.
- A verified profile goes back for review when its name, birth date or church changes.

## Before real members join

- Connect a payment provider. `pay` in `server/accounts.ts` marks a membership as paid without taking money, and the prices in `plans.ts` are placeholders.
- Add a way to reset a forgotten password. It needs an email service.
- Remove the test account.
