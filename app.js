const defaults = [
  { label: 'Track 1', cc: '', value: 127 },
  { label: 'Track 2', cc: '', value: 127 },
  { label: 'Rhythm', cc: '', value: 127 },
  { label: 'All stop', cc: '', value: 127 },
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

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved && validNumber(saved.channel, 1, 16) && Array.isArray(saved.controls) && saved.controls.length === defaults.length &&
      saved.controls.every(control => typeof control.label === 'string' && control.label.length <= 24 &&
        (control.cc === '' || validNumber(control.cc, 0, 127)) && validNumber(control.value, 0, 127))) {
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
    symbol.textContent = ['◉', '◉', '♫', '■'][index];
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
      const input = document.createElement('input');
      input.setAttribute('aria-label', `${field === 'cc' ? 'CC number' : field} for control ${index + 1}`);
      input.value = control[field];
      if (field === 'label') {
        input.type = 'text';
        input.maxLength = 24;
      } else {
        input.type = 'number';
        input.min = 0;
        input.max = 127;
        input.placeholder = field === 'cc' ? '—' : '';
      }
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
