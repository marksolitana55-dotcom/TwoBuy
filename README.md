# TWOBuy PWA, module 1
Install: upload this folder to any HTTPS static host (Netlify Drop, GitHub Pages, Cloudflare Pages). No build step.
Open the link, then Add to Home Screen. Open it once online so it can cache for offline use.
After editing files, change the cache name in sw.js so phones get the update.
Data stays on each device; download backups often. Devices do not sync.
## Test on a phone and a tablet
1. Add a product with starting quantity 10.
2. Scan it, sell 2: stock shows 8, dashboard shows the sale.
3. Try selling more than stock: blocked.
4. Stock-in 5, then remove 1 as Damaged.
5. Turn on airplane mode and reopen.
6. Download a backup, change data, restore.

## Logins (module 2)
The first screen creates the admin. Test: add a cashier and inventory staff and check their tabs; wait 10 idle minutes; disable a user. To update a phone, close the app fully and reopen it online.
