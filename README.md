# BunnyMC Store

A responsive, static Minecraft server store catalogue built with HTML, CSS and JavaScript.

## Included
- Home, Ranks and Coins sections
- Black and purple premium gaming design
- Mobile navigation and responsive product cards
- Discord enquiry buttons using `https://discord.gg/qUc4F5VMs4`
- No payment gateway, checkout, server-side code or paid hosting required

## Important: edit your products first
Open `script.js` and edit the `ranks` and `coins` arrays near the top.
- Replace example descriptions with the actual perks and coin amounts.
- Replace `Ask on Discord` with a price if you want to display one.
- Add or remove product objects as needed.

The current product names are editable examples and do not confirm current BunnyMC prices or perks.

## Preview locally
Double-click `index.html` to open it in your browser. For a local development server, you can use VS Code with the Live Server extension.

## Deploy free with Cloudflare Pages
1. Create a GitHub account at https://github.com if you do not already have one.
2. Create a new **public** repository named `bunnymc-store`.
3. Upload `index.html`, `styles.css`, `script.js` and this README to the repository root.
4. Create or sign in to a Cloudflare account at https://dash.cloudflare.com.
5. Open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
6. Select your `bunnymc-store` repository.
7. For a plain HTML site, use:
   - Framework preset: **None**
   - Build command: leave blank
   - Build output directory: `/` (repository root)
8. Click **Save and Deploy**.
9. Cloudflare will provide a free address similar to `https://bunnymc-store.pages.dev`.

## Custom domain
You do not need to buy a domain to publish this site. If you already control `bunnymc.pro`, you can later add `store.bunnymc.pro` in the Cloudflare Pages project's **Custom domains** section and follow the DNS instructions shown there. Domain ownership and DNS access are required.

## Discord purchase flow
Buttons open the BunnyMC Discord invite. Discord invite links do not automatically create a ticket or pre-fill a message. Players should join the server and open the appropriate purchase ticket channel using your server's ticket system.

To link directly to a channel, replace the invite URL in `script.js` and `index.html` with a Discord channel URL such as `https://discord.com/channels/SERVER_ID/CHANNEL_ID`. Players must already have access to that channel. You can find the IDs by enabling Developer Mode in Discord and choosing Copy Server ID / Copy Channel ID.

## Notes
- This is a catalogue, not a payment processor.
- It does not collect payment details or process transactions.
- Keep the Discord invite current. If you change it, update `DISCORD_INVITE` in `script.js` and the Discord links in `index.html`.
