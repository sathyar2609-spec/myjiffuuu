JIFFY'S LITTLE MESSAGE WEBSITE — QUICK START

WHAT'S INCLUDED
- index.html: the website page
- styles.css: soft pink mobile-friendly design
- messages.js: your message content (edit this file to add/change notes)
- script.js: displays messages and surprise button

HOW TO PREVIEW
1. Keep all four files in the same folder.
2. Open index.html in a browser on your computer.
   (If your browser blocks local scripts, use the Netlify upload method below to preview online.)

HOW TO ADD YOUR OWN MESSAGES
1. Open messages.js in a text editor (Notepad is fine).
2. Find the const messages = [ ... ] section.
3. Copy one complete message object, including its braces and comma, and paste it before the closing ];.
4. Change title, text and date. Save the file.
5. Upload the updated website folder to Netlify again.

Example message object:
  {
    title: "Proud of you",
    text: "I hope you know how much I believe in you. ♡",
    date: "A LITTLE REMINDER"
  },

HOW TO PUBLISH A MOBILE LINK WITH NETLIFY
1. Open https://app.netlify.com/drop in your browser.
2. Sign in or create a free Netlify account.
3. Drag the jiffy_message_website folder onto the upload area.
   On a phone, you may need to use a file manager to select the folder, or do this step on a laptop/desktop.
4. Wait for Netlify to publish the site.
5. Netlify will show a live website URL ending in netlify.app. Open it on your phone to test it.
6. Use the Netlify site settings to change the random site name if a custom available name is offered.
7. Copy the live URL and send it to Jiffy on WhatsApp.

IMPORTANT PRIVACY NOTE
This starter website has no public form for visitors to add messages. You add messages by editing messages.js and re-uploading the site.
However, the published link is public to anyone who has it, and the messages.js file can be viewed by a technically curious visitor. Do not put passwords, private secrets, or sensitive information here.
For a truly private site with sign-in and an online message editor only you can use, we would need to add authentication and a database in a later step.


NEW PLAYFUL INTERACTIONS
- "What do you need today?" buttons reveal a hug, laugh, or courage note.
- Tapping the page creates a tiny floating heart or flower.
- The surprise button cycles through surprise messages.


PHOTO MEMORY GAME
- Four uploaded photos are included in the assets folder.
- Jiffy taps "TAP TO REVEAL" to see each photo and its personal caption.
- Reveal all four to see the final note.
- Keep the assets folder together with the HTML, CSS and JS files when publishing.


LATEST PLAYFUL INTERACTIONS
- Gentle mood check-in with supportive responses (no pressure to be happy).
- Food menu buttons build a WhatsApp message with her chosen craving. No order is placed automatically.
- Tap the cloud to reveal a rainbow reminder.
- Floating hearts appear when tapping the page.
- Keep the assets folder with the website when publishing.
