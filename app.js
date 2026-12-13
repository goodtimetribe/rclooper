const defaults = [
  { label: 'KIT', cc: 20, value: 127 },
  { label: 'RHY REVERB', cc: 21, value: 127 },
  { label: 'TONE LOW', cc: 22, value: 127 },
  { label: 'LOOP FX', cc: 23, value: 127 },
  { label: 'FX TYPE', cc: 24, value: 127 },
  { label: 'T2 LEVEL1', cc: 25, value: 127 },
  { label: 'T2 LEVEL1', cc: 26, value: 127 },
  { label: 'RHY FILL', cc: 27, value: 127 },
];
const assignTargets = [
  'T1, T2 REC/PLY', 'T1, T2 PLY/STP', 'T1, T2 CLEAR', 'T1, T2 UND/RED',
  'T1, T2 REVERSE', 'T1, T2 1SHOT', 'T1, T2 LEVEL1', 'T1, T2 LEVEL2',
  'T1, T2 PAN', 'T1, T2 START', 'T1, T2 STOP', 'T1, T2 LOOP.S',
  'T1, T2 TEMPO.S', 'T1, T2 INPUT', 'T1, T2 OUTPUT', 'TRK SELECT',
  'CUR REC/PLY', 'CUR CLEAR', 'CUR UND/RED', 'CUR REVERSE', 'CUR 1SHOT',
  'CUR LEVEL1', 'CUR LEVEL2', 'CUR PAN', 'CUR START', 'CUR STOP',
  'CUR LOOP.S', 'CUR TEMPO.S', 'CUR INPUT', 'CUR OUTPUT', 'UNDO/REDO',
  'ALL START', 'TAP TEMPO', 'TEMPO UP', 'TEMPO DOWN', 'TEMPO', 'DUB MODE',
  'REC ACTION', 'QUANTIZE', 'AUTO REC', 'A.REC SENS', 'A.REC SRC',
  'LOOP LENGTH', 'PLAY MODE', 'SINGL CHNGE', 'FADE TIME', 'ALL ST TRK',
  'TRK CHAIN', 'LOOP FX', 'TR1 FX', 'TR2 FX', 'CUR TR FX', 'FX TYPE',
  'FX INC', 'FX DEC', 'FX CONTROL', 'RHYTHM P/S', 'RHYTHM PLAY',
  'RHYTHM STOP', 'RHYTHM LEV1', 'RHYTHM LEV2', 'RHY REVERB', 'RHY PATTERN',
  'VARIATION', 'VAR.CHANGE', 'KIT', 'RHY START', 'RHY STOP', 'REC COUNT',
  'PLAY COUNT', 'RHY FILL', 'RHY PART1–4', 'TONE LOW', 'TONE HIGH',
  'MEMORY INC', 'MEMORY DEC', 'MEMORY LEV1', 'MEMORY LEV2',
];
const assignCcNumbers = [
  ...Array.from({ length: 31 }, (_, index) => index + 1),
  ...Array.from({ length: 32 }, (_, index) => index + 64),
];
const storageKey = 'rclooper-settings-v1';
const pads = document.querySelector('#pads');
const rows = document.querySelector('#assignment-rows');
const channel = document.querySelector('#channel');
const outputSelect = document.querySelector('#midi-output');
const connect = document.querySelector('#connect');
const status = document.querySelector('#midi-status');
const surfaceStatus = document.querySelector('#surface-status');
let midi;
let output;
let settings = { channel: 1, controls: defaults.map(control => ({ ...control })) };

function validNumber(value, min, max) {
  return Number.isInteger(value) && value >= min && value <= max;
}

function validCc(value) {
  return value === '' || assignCcNumbers.includes(value);
}

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved && validNumber(saved.channel, 1, 16) && Array.isArray(saved.controls) && saved.controls.length === defaults.length &&
      saved.controls.every(control => typeof control.label === 'string' && control.label.length <= 24 &&
        validCc(control.cc) && validNumber(control.value, 0, 127))) {
    settings = saved;
  }
} catch {
  // The surface remains usable if browser storage is unavailable or invalid.
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(settings));
  } catch {
    setStatus('Could not save settings in this browser.');
  }
}

function setStatus(message) {
  status.textContent = message;
}

function render() {
  channel.value = settings.channel;
  pads.replaceChildren();
  rows.replaceChildren();
  settings.controls.forEach((control, index) => {
    const pad = document.createElement('button');
    pad.type = 'button';
    pad.className = 'pad';
    pad.disabled = !output || control.cc === '';
    pad.setAttribute('aria-label', `Send ${control.label || `Control ${index + 1}`}`);
    const number = document.createElement('span');
    number.className = 'pad-number';
    number.textContent = `0${index + 1} / CONTROL`;
    const symbol = document.createElement('span');
    symbol.className = 'pad-symbol';
    symbol.textContent = ['◉', '◉', '♫', '■'][index % 4];
    const title = document.createElement('strong');
    title.textContent = control.label || `Control ${index + 1}`;
    const detail = document.createElement('span');
    detail.className = 'pad-detail';
    detail.textContent = control.cc === '' ? 'NOT ASSIGNED' : `CC ${control.cc}  /  VALUE ${control.value}`;
    pad.append(number, symbol, title, detail);
    pad.addEventListener('click', () => {
      try {
        output.send([0xB0 + settings.channel - 1, control.cc, control.value]);
        setStatus(`Sent CC ${control.cc}, value ${control.value} on channel ${settings.channel}.`);
      } catch {
        setStatus('Could not send MIDI. Check your output connection.');
      }
    });
    pads.append(pad);

    const row = document.createElement('tr');
    const name = document.createElement('td');
    name.className = 'row-name';
    name.textContent = `0${index + 1}  /  CONTROL`;
    row.append(name);
    for (const field of ['label', 'cc', 'value']) {
      const cell = document.createElement('td');
      const input = document.createElement(field === 'label' || field === 'cc' ? 'select' : 'input');
      input.setAttribute('aria-label', `${field === 'cc' ? 'CC number' : field} for control ${index + 1}`);
      if (field === 'label') {
        for (const target of assignTargets) input.add(new Option(target, target));
        if (control.label && !assignTargets.includes(control.label)) {
          input.add(new Option(`Existing: ${control.label}`, control.label));
        }
      } else {
        if (field === 'cc') {
          input.add(new Option('—', ''));
          for (const cc of assignCcNumbers) input.add(new Option(`CC ${cc}`, cc));
        } else {
          input.type = 'number';
          input.min = 0;
          input.max = 127;
        }
      }
      input.value = control[field];
      input.addEventListener('change', () => {
        const value = input.value.trim();
        if (field === 'label') control.label = value;
        else if (field === 'cc' && value === '') control.cc = '';
        else if (value !== '' && validNumber(Number(value), 0, 127)) control[field] = Number(value);
        save();
        render();
      });
      cell.append(input);
      row.append(cell);
    }
    const state = document.createElement('td');
    state.className = 'assignment-state';
    state.textContent = control.cc === '' ? '○  UNASSIGNED' : '●  ASSIGNED';
    row.append(state);
    rows.append(row);
  });
  surfaceStatus.textContent = output ? 'OUTPUT SELECTED' : 'OFFLINE';
}

function updateOutputs() {
  const selected = outputSelect.value;
  outputSelect.replaceChildren(new Option('Select MIDI output', ''));
  for (const port of midi.outputs.values()) {
    if (port.state === 'connected') outputSelect.add(new Option(port.name || 'Unnamed MIDI output', port.id));
  }
  outputSelect.value = [...outputSelect.options].some(option => option.value === selected) ? selected : '';
  output = midi.outputs.get(outputSelect.value);
  outputSelect.disabled = outputSelect.options.length === 1;
  setStatus(output ? `Connected to ${output.name || 'MIDI output'}.` : 'Select a MIDI output to send commands.');
  render();
}

connect.addEventListener('click', async () => {
  if (!navigator.requestMIDIAccess) {
    setStatus('Web MIDI is unavailable. Use a supported browser on localhost or HTTPS.');
    return;
  }
  try {
    midi = await navigator.requestMIDIAccess();
    midi.onstatechange = updateOutputs;
    connect.textContent = 'MIDI enabled';
    connect.disabled = true;
    updateOutputs();
  } catch {
    setStatus('MIDI access was not granted. Check your browser permissions and try again.');
  }
});

outputSelect.addEventListener('change', updateOutputs);
channel.addEventListener('change', () => {
  const value = Number(channel.value);
  if (channel.value !== '' && validNumber(value, 1, 16)) settings.channel = value;
  save();
  render();
});
render();
