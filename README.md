# RCLooper

An independent browser-based MIDI control surface and assignment designer for the BOSS RC-500 Loop Station. RCLooper is not affiliated with or endorsed by BOSS or Roland.

## Get started

### Downloadable releases

Download the package for your computer from the [latest GitHub release](https://github.com/goodtimetribe/rclooper/releases/latest). Each package includes RCLooper and a portable Node.js runtime; no installation or repository tooling is required.

| Platform | Package | Start |
|---|---|---|
| Windows 64-bit (x64) | `rclooper-1.0.1-windows-x64.zip` | Extract, then double-click `Start-RCLooper.cmd` |
| macOS Apple Silicon | `rclooper-1.0.1-macos-arm64.tar.gz` | Extract, then double-click `Start-RCLooper.command` |
| macOS Intel | `rclooper-1.0.1-macos-x64.tar.gz` | Extract, then double-click `Start-RCLooper.command` |
| Linux 64-bit (x64) | `rclooper-1.0.1-linux-x64.tar.gz` | Extract, then run `./Start-RCLooper.sh` |
| Linux 64-bit ARM | `rclooper-1.0.1-linux-arm64.tar.gz` | Extract, then run `./Start-RCLooper.sh` |

The launcher starts a local-only server at <http://localhost:3000> and attempts to open Chrome, Edge, or your default browser. Keep the launcher window or terminal open while using RCLooper, and close it when finished. If the browser does not open, visit that address manually.

Use Chrome or Edge with Web MIDI enabled; Web MIDI is not consistently supported by other browsers. On macOS, an unsigned downloaded launcher or runtime may require **Control-click → Open** on first use. On Linux, open the extracted folder in a terminal and run the start script. The package's browser launch and Web MIDI permission still depend on your desktop browser and security settings.

### From source

With Node.js 18 or later installed, run `npm start` and open <http://localhost:3000> in Chrome or Edge.

Select **Enable MIDI**, grant permission, and choose the MIDI input and output devices. Connect the controller and RC-500 through compatible MIDI hardware or interfaces. Set separate input and output channels, then configure the eight ASSIGN rules. Pressing a test pad sends a configured MIDI CC target. Settings are saved in your browser's local storage.

RCLooper sends MIDI CC messages; it does not configure or read the RC-500's assignments, and does not provide device-state feedback. Consult your device documentation when setting up matching assigns. Connect the computer to the RC-500 through compatible MIDI hardware; RCLooper cannot provide a USB driver or verify device state. Web MIDI requires a secure context (HTTPS or localhost) and browser support.

### Workspace overview

The Live controls workspace keeps MIDI readiness and channel routing above the RC-500 control cards. The cards expose each enabled target's current live-control state without replacing physical-device feedback.

<p align="center">
  <img src="docs/assets/readme/rclooper-workspace-live-controls.png" alt="RCLooper workspace showing MIDI connection, channel routing, and live controls" width="1200">
</p>

*Live controls provide quick access to MIDI setup, assignments, and the target controls used during a session.*

## ASSIGN configuration

The Assignments panel models the RC-500's eight ASSIGN slots. Each slot stores its own enabled state, SOURCE, SRC MODE, TARGET, TARGET MIN, and TARGET MAX values. SOURCE and MIDI CC TARGET values are structured separately; supported ASSIGN CC numbers are 1-31 and 64-95.

Assignments are saved in browser localStorage under the versioned `rclooper-settings-v2` key. Older `rclooper-settings-v1` generic controls are loaded through a safe migration to the new eight-slot model. For a MIDI CC SOURCE targeting an internal RC-500 function, RCLooper forwards that source CC unchanged on the selected output channel; the matching ASSIGN must already be configured on the physical RC-500. RCLooper does not invent or send undocumented RC-500 SysEx. The performance pads can send a test MIDI CC when an ASSIGN's TARGET is a MIDI CC target.

RCLooper also listens to connected Web MIDI inputs for Control Change messages on the configured MIDI channel. ASSIGN sources accept CC 1-31 and 64-95; CC 32-63 are not assignment sources. MOMENT maps the incoming value across the configured target range, while TOGGLE changes state on a rising value at the browser evaluator's threshold of 64 for browser-side evaluation. Internal-target passthrough does not map or toggle the value: every matching source CC is forwarded unchanged so the physical RC-500 applies its own ASSIGN interpretation. MIDI CC targets use the existing outgoing MIDI path. No undocumented RC-500 protocol is implemented.

### Assignment list and editor

The assignment list mirrors the eight physical ASSIGN slots. Turn a slot on or off, choose it to edit, or open the setup shortcut for an individual control.

<p align="center">
  <img src="docs/assets/readme/assignments-eight-slot-list.png" alt="Eight-slot assignment list with enabled states and ready or test status" width="760">
</p>

*Each row summarizes its source, target, enabled state, and available action.*

The adjacent editor organizes each slot into source, target, behavior, and output steps. MIDI Learn fills the source from incoming hardware; the remaining fields define how RCLooper interprets or forwards that control.

<p align="center">
  <img src="docs/assets/readme/assignments-list-and-editor.png" alt="Assignment list beside the editor for source, target, behavior, and output" width="1100">
</p>

*Edit one control while retaining the full eight-slot mapping for context.*

### Practical routing example

The route is intentionally split into input and output sides:

```text
Circuit Tracks  MIDI INPUT  CH 3  CC1
        ->      RCLooper ASSIGN 1: SOURCE CC1 -> KIT
        ->      RC-500  MIDI OUTPUT  CH 8  CC1
        ->      physical RC-500 ASSIGN 1: SOURCE CC1 -> KIT
```

**Input Channel** controls which incoming messages RCLooper listens to. **Output Channel** controls the channel used for forwarded or generated MIDI CC messages. For example, an internal RC-500 ASSIGN target such as `KIT` can use `SOURCE CC #1`: RCLooper forwards `CC #1` unchanged, and the physical RC-500's matching ASSIGN converts it into KIT control. RCLooper does not encode or configure KIT.

<p align="center">
  <img src="docs/assets/readme/midi-setup-channels.png" alt="MIDI setup showing an input on channel 3 and RC-500 output on channel 8" width="1100">
</p>

*Select separate MIDI devices and input/output channels to match the physical routing path.*

### MIDI Learn checklist

1. Enable MIDI and select the intended MIDI input and output.
2. Set **Input Channel** to match the controller and **Output Channel** to match the RC-500.
3. Change an ASSIGN SOURCE to a MIDI CC, then press **Learn**.
4. Move or press the controller. A valid CC (`1-31` or `64-95`) is captured; unsupported CCs remain visible but are rejected.
5. Send the control again to verify the ASSIGN result and MOMENT/TOGGLE behavior.
6. For a MIDI CC TARGET, confirm the selected output receives the target CC rather than the source CC.

<p align="center">
  <img src="docs/assets/readme/midi-routing-test-output.png" alt="MIDI target test showing a successful event and the selected output channel" width="1100">
</p>

*The activity result confirms the generated CC value and destination reported by RCLooper.*

### Internal RC-500 target bridge example

```text
Circuit Tracks  CH 3  CC1 value 74
        ->      RCLooper ASSIGN 1: SOURCE CC1 -> KIT
        ->      RC-500  CH 8  CC1 value 74
        ->      physical RC-500 ASSIGN: SOURCE CC1 -> KIT
```

The RC-500 must have the matching ASSIGN configured, including its own target MIN/MAX values. RCLooper only bridges the source CC and preserves each incoming value from 0 through 127.

### Target, FX, and kit selectors

Targets are grouped around the RC-500 control they represent. Selecting an internal target exposes its supported value range and makes the corresponding physical ASSIGN the final interpreter of the forwarded source CC.

<p align="center">
  <img src="docs/assets/readme/assignment-target-selector.png" alt="Expanded assignment target selector with RC-500 control categories" width="900">
</p>

*Choose the RC-500 function that the matching physical ASSIGN is configured to control.*

FX Type and kit assignments use compact selectors for the values defined by the physical device. These lists choose what RCLooper displays and sends; they do not reconfigure the RC-500.

<p align="center">
  <img src="docs/assets/readme/fx-type-selector.png" alt="Expanded FX Type selector showing scatter, repeat, shift, and vinyl flick options" width="520">
</p>

*FX Type exposes the available effect presets for the assignment's current target range.*

<p align="center">
  <img src="docs/assets/readme/kit-selector.png" alt="Expanded kit selector showing Studio, Live, Heavy, Rock, and other RC-500 kits" width="520">
</p>

*The kit selector presents the supported physical RC-500 kit names.*

### Live Value control

For enabled MIDI CC sources targeting an internal RC-500 function, the assignment card includes a **Live Value** control. Its options come from the target's configured MIN-to-MAX metadata range. Incoming hardware CC values update that control silently; the underlying passthrough value remains unchanged.

The two equivalent control paths are:

```text
HARDWARE
Circuit Tracks knob
    -> CH3 CC1
    -> RCLooper
    -> CH8 CC1 unchanged
    -> RC-500 ASSIGN
    -> KIT

MOUSE
RCLooper KIT Live Value
    -> representative CC1 value
    -> CH8
    -> RC-500 ASSIGN
    -> KIT
```

Changing the Live Value control sends the source CC through the same selected MIDI output path. The displayed value reflects the last value routed or resolved by RCLooper; it is not verified parameter-state feedback from the RC-500.

## Maintainer releases

Every push and pull request runs the test suite on Windows, macOS, and Linux, then builds and validates the portable Windows, macOS, and Linux packages. Pushes do not publish releases. Pushing a semantic version tag publishes a public GitHub Release only after the workflow confirms that the tag version exactly matches `package.json` and all ten package/checksum assets pass validation.

For a release:

1. Start from an up-to-date `main`: `git switch main` and `git pull --ff-only origin main`.
2. Set the intended version without creating a tag: `npm version 1.2.3 --no-git-tag-version`.
3. Run `npm test`. On Windows, also run `npm run package:all` and `npm run verify:package` when a local full-package check is required.
4. Commit the version and release changes, push `main`, and confirm the **CI** workflow succeeds.
5. Create the annotated tag with `git tag -a v1.2.3 -m "RCLooper v1.2.3"`.
6. Push the tag with `git push origin v1.2.3`, then confirm the **Release** workflow published the five portable archives and their five `.sha256` files.

The tag must follow `vMAJOR.MINOR.PATCH` with optional SemVer prerelease or build metadata, and its portion after `v` must exactly equal the `package.json` version. Rerunning a failed or completed **Release** workflow is safe: the workflow rebuilds and validates packages, replaces matching release assets, and keeps a single public release for the tag.
