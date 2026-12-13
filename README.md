# RCLooper

An independent browser-based MIDI control surface and assignment designer for the BOSS RC-500 Loop Station. RCLooper is not affiliated with or endorsed by BOSS or Roland.

## Get started

With Node.js 18 or later installed, run `npm start` and open <http://localhost:3000>. Use a browser that supports Web MIDI, and connect your RC-500 through a MIDI interface.

Select **Enable MIDI**, grant permission, and choose a MIDI output. Set the MIDI channel and enter a CC number and value for each control to match the MIDI assigns configured on your RC-500. Press an assigned control to send its CC message. Labels and mappings are saved in your browser's local storage.

RCLooper sends MIDI CC messages; it does not configure or read the RC-500's assignments, and does not provide device-state feedback. Consult your device documentation when setting up matching assigns. Web MIDI requires a secure context (HTTPS or localhost) and browser support.

## ASSIGN configuration

The Assignments panel models the RC-500's eight ASSIGN slots. Each slot stores its own enabled state, SOURCE, SRC MODE, TARGET, TARGET MIN, and TARGET MAX values. SOURCE and MIDI CC TARGET values are structured separately; supported ASSIGN CC numbers are 1-31 and 64-95.

Assignments are saved in browser localStorage under the versioned `rclooper-settings-v2` key. Older `rclooper-settings-v1` generic controls are loaded through a safe migration to the new eight-slot model. Internal RC-500 targets are configuration only: RCLooper does not invent or send undocumented RC-500 SysEx. The performance pads can send a test MIDI CC when an ASSIGN's TARGET is a MIDI CC target.

RCLooper also listens to connected Web MIDI inputs for Control Change messages on the configured MIDI channel. ASSIGN sources accept CC 1-31 and 64-95; CC 32-63 are not assignment sources. MOMENT maps the incoming value across the configured target range, while TOGGLE changes state on a rising value at the browser evaluator's threshold of 64. Internal targets produce an observable resolved result only, while MIDI CC targets use the existing outgoing MIDI path. No undocumented RC-500 protocol is implemented.

### MIDI Learn checklist

1. Enable MIDI and select the intended MIDI input and output.
2. Set the app MIDI channel to match the controller.
3. Change an ASSIGN SOURCE to a MIDI CC, then press **Learn**.
4. Move or press the controller. A valid CC (`1-31` or `64-95`) is captured; unsupported CCs remain visible but are rejected.
5. Send the control again to verify the ASSIGN result and MOMENT/TOGGLE behavior.
6. For a MIDI CC TARGET, confirm the selected output receives the target CC rather than the source CC.
