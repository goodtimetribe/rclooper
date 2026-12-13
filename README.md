# RCLooper

An independent browser-based MIDI control surface and assignment designer for the BOSS RC-500 Loop Station. RCLooper is not affiliated with or endorsed by BOSS or Roland.

## Get started

With Node.js 18 or later installed, run `npm start` and open <http://localhost:3000>. Use a browser that supports Web MIDI, and connect your RC-500 through a MIDI interface.

Select **Enable MIDI**, grant permission, and choose a MIDI output. Set the MIDI channel and enter a CC number and value for each control to match the MIDI assigns configured on your RC-500. Press an assigned control to send its CC message. Labels and mappings are saved in your browser's local storage.

RCLooper sends MIDI CC messages; it does not configure or read the RC-500's assignments, and does not provide device-state feedback. Consult your device documentation when setting up matching assigns. Web MIDI requires a secure context (HTTPS or localhost) and browser support.
