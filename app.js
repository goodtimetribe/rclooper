const ASSIGNMENT_COUNT = 8;
const ASSIGN_CC_NUMBERS = [
  ...Array.from({ length: 31 }, (_, index) => index + 1),
  ...Array.from({ length: 32 }, (_, index) => index + 64),
];
const SOURCE_CONTROLLERS = [
  ['PEDAL1', 'PEDAL1'],
  ['PEDAL2', 'PEDAL2'],
  ['PEDAL3', 'PEDAL3'],
  ['EXP_PEDAL', 'EXP PEDAL'],
  ['CTL1_PEDAL', 'CTL1 PEDAL'],
  ['CTL2_PEDAL', 'CTL2 PEDAL'],
  ['TR1_KNOB', 'TR1 KNOB'],
  ['TR2_KNOB', 'TR2 KNOB'],
  ['TR1_PLAY_STOP', 'TR1 PLY/STOP'],
  ['TR2_PLAY_STOP', 'TR2 PLY/STOP'],
  ['CURRENT_TRACK_CHANGE', 'CUR TR CHG'],
  ['SYNC_START', 'SYNC START'],
];
const SOURCE_MODES = ['MOMENT', 'TOGGLE'];
const binaryValues = ['OFF', 'ON'];
const levelValues = Array.from({ length: 201 }, (_, index) => index);
const toneValues = Array.from({ length: 21 }, (_, index) => index - 10);
const kitValues = [
  'Studio', 'Live', 'Light', 'Heavy', 'Rock', 'Metal', 'Jazz', 'Brush',
  'Cajon', 'Drum&Bass', 'R&B', 'Dance', 'Techno', 'Dance Beats', 'HipHop',
  '808+909',
];
const effectTypeValues = [
  'SCATTER1', 'SCATTER2', 'SCATTER3', 'SCATTER4',
  'REPEAT1', 'REPEAT2', 'REPEAT3', 'SHIFT1', 'SHIFT2', 'VINYL FLICK',
];
const variationValues = ['A', 'B'];
const patternValues = [
  'SimpleBeat1', 'SimpleBeat2', 'SimpleBeat3', 'SimpleBeat4',
  'GrooveBeat1', 'GrooveBeat2', 'GrooveBeat3', 'GrooveBeat4',
  'GrooveBeat5', 'GrooveBeat6', 'GrooveBeat7',
  'Rock1', 'Rock2', 'Rock3', 'Rock4',
  'Funk1', 'Funk2', 'Funk3', 'Funk4',
  'Shuffle1', 'Shuffle2', 'Shuffle3', 'Shuffle4', 'Shuffle5',
  'Swing1', 'Swing2', 'Swing3', 'Swing4', 'Swing5',
];

function definition(id, label, values, defaultMin = values[0], defaultMax = values[values.length - 1]) {
  return { id, label, values, defaultMin, defaultMax, type: 'internal' };
}

const targetDefinitions = [
  definition('T1_T2_REC_PLY', 'T1, T2 REC/PLY', binaryValues),
  definition('T1_T2_PLY_STP', 'T1, T2 PLY/STP', binaryValues),
  definition('T1_T2_CLEAR', 'T1, T2 CLEAR', binaryValues),
  definition('T1_T2_UND_RED', 'T1, T2 UND/RED', binaryValues),
  definition('T1_T2_REVERSE', 'T1, T2 REVERSE', binaryValues),
  definition('T1_T2_1SHOT', 'T1, T2 1SHOT', binaryValues),
  definition('T1_T2_LEVEL1', 'T1, T2 LEVEL1', levelValues, 0, 200),
  definition('T1_T2_LEVEL2', 'T1, T2 LEVEL2', levelValues, 0, 200),
  definition('T1_T2_PAN', 'T1, T2 PAN', binaryValues),
  definition('T1_T2_START', 'T1, T2 START', binaryValues),
  definition('T1_T2_STOP', 'T1, T2 STOP', binaryValues),
  definition('T1_T2_LOOP_S', 'T1, T2 LOOP.S', binaryValues),
  definition('T1_T2_TEMPO_S', 'T1, T2 TEMPO.S', binaryValues),
  definition('T1_T2_INPUT', 'T1, T2 INPUT', binaryValues),
  definition('T1_T2_OUTPUT', 'T1, T2 OUTPUT', binaryValues),
  definition('TRK_SELECT', 'TRK SELECT', binaryValues),
  definition('CUR_REC_PLY', 'CUR REC/PLY', binaryValues),
  definition('CUR_CLEAR', 'CUR CLEAR', binaryValues),
  definition('CUR_UND_RED', 'CUR UND/RED', binaryValues),
  definition('CUR_REVERSE', 'CUR REVERSE', binaryValues),
  definition('CUR_1SHOT', 'CUR 1SHOT', binaryValues),
  definition('CUR_LEVEL1', 'CUR LEVEL1', levelValues, 0, 200),
  definition('CUR_LEVEL2', 'CUR LEVEL2', levelValues, 0, 200),
  definition('CUR_PAN', 'CUR PAN', binaryValues),
  definition('CUR_START', 'CUR START', binaryValues),
  definition('CUR_STOP', 'CUR STOP', binaryValues),
  definition('CUR_LOOP_S', 'CUR LOOP.S', binaryValues),
  definition('CUR_TEMPO_S', 'CUR TEMPO.S', binaryValues),
  definition('CUR_INPUT', 'CUR INPUT', binaryValues),
  definition('CUR_OUTPUT', 'CUR OUTPUT', binaryValues),
  definition('UNDO_REDO', 'UNDO/REDO', binaryValues),
  definition('ALL_START', 'ALL START', binaryValues),
  definition('TAP_TEMPO', 'TAP TEMPO', binaryValues),
  definition('TEMPO_UP', 'TEMPO UP', binaryValues),
  definition('TEMPO_DOWN', 'TEMPO DOWN', binaryValues),
  definition('TEMPO', 'TEMPO', binaryValues),
  definition('DUB_MODE', 'DUB MODE', binaryValues),
  definition('REC_ACTION', 'REC ACTION', binaryValues),
  definition('QUANTIZE', 'QUANTIZE', binaryValues),
  definition('AUTO_REC', 'AUTO REC', binaryValues),
  definition('A_REC_SENS', 'A.REC SENS', binaryValues),
  definition('A_REC_SRC', 'A.REC SRC', binaryValues),
  definition('LOOP_LENGTH', 'LOOP LENGTH', binaryValues),
  definition('PLAY_MODE', 'PLAY MODE', binaryValues),
  definition('SINGL_CHNGE', 'SINGL CHNGE', binaryValues),
  definition('FADE_TIME', 'FADE TIME', binaryValues),
  definition('ALL_ST_TRK', 'ALL ST TRK', binaryValues),
  definition('TRK_CHAIN', 'TRK CHAIN', binaryValues),
  definition('LOOP_FX', 'LOOP FX', binaryValues),
  definition('TR1_FX', 'TR1 FX', binaryValues),
  definition('TR2_FX', 'TR2 FX', binaryValues),
  definition('CUR_TR_FX', 'CUR TR FX', binaryValues),
  definition('FX_TYPE', 'FX TYPE', effectTypeValues),
  definition('FX_INC', 'FX INC', binaryValues),
  definition('FX_DEC', 'FX DEC', binaryValues),
  definition('FX_CONTROL', 'FX CONTROL', binaryValues),
  definition('RHYTHM_PLY_STP', 'RHYTHM P/S', binaryValues),
  definition('RHYTHM_PLAY', 'RHYTHM PLAY', binaryValues),
  definition('RHYTHM_STOP', 'RHYTHM STOP', binaryValues),
  definition('RHYTHM_LEVEL1', 'RHYTHM LEV1', levelValues, 0, 200),
  definition('RHYTHM_LEVEL2', 'RHYTHM LEV2', levelValues, 0, 200),
  definition('RHY_REVERB', 'RHY REVERB', Array.from({ length: 101 }, (_, index) => index), 0, 100),
  definition('RHY_PATTERN', 'RHY PATTERN', patternValues),
  definition('VARIATION', 'VARIATION', variationValues),
  definition('VAR_CHANGE', 'VAR.CHANGE', binaryValues),
  definition('KIT', 'KIT', kitValues),
  definition('RHY_START', 'RHY START', binaryValues),
  definition('RHY_STOP', 'RHY STOP', binaryValues),
  definition('REC_COUNT', 'REC COUNT', binaryValues),
  definition('PLAY_COUNT', 'PLAY COUNT', binaryValues),
  definition('RHY_FILL', 'RHY FILL', binaryValues),
  definition('RHY_PART1_4', 'RHY PART1-4', binaryValues),
  definition('TONE_LOW', 'TONE LOW', toneValues, -10, 10),
  definition('TONE_HIGH', 'TONE HIGH', toneValues, -10, 10),
  definition('MEMORY_INC', 'MEMORY INC', binaryValues),
  definition('MEMORY_DEC', 'MEMORY DEC', binaryValues),
  definition('MEMORY_LEVEL1', 'MEMORY LEV1', levelValues, 0, 200),
  definition('MEMORY_LEVEL2', 'MEMORY LEV2', levelValues, 0, 200),
].map(item => [item.id, item]);

for (const cc of ASSIGN_CC_NUMBERS) {
  const item = definition(`MIDI_CC_${cc}`, `MIDI CC #${cc}`, Array.from({ length: 128 }, (_, index) => index));
  item.type = 'midi-cc';
  item.cc = cc;
  targetDefinitions.push([item.id, item]);
}

const targetDefinitionMap = new Map(targetDefinitions);
const targetDefinitionByLabel = new Map(
  [...targetDefinitionMap.values()].map(item => [item.label, item]),
);
const storageKey = 'rclooper-settings-v2';
const pads = document.querySelector('#pads');
const assignmentCards = document.querySelector('#assignment-cards');
const inputChannel = document.querySelector('#input-channel');
const outputChannel = document.querySelector('#output-channel');
const outputSelect = document.querySelector('#midi-output');
const inputSelect = document.querySelector('#midi-input');
const connect = document.querySelector('#connect');
const status = document.querySelector('#midi-status');
const surfaceStatus = document.querySelector('#surface-status');
const inputStatus = document.querySelector('#midi-input-status');
const assignmentResult = document.querySelector('#assignment-result');
const routeInputDevice = document.querySelector('#route-input-device');
const routeInputChannel = document.querySelector('#route-input-channel');
const routeOutputDevice = document.querySelector('#route-output-device');
const routeOutputChannel = document.querySelector('#route-output-channel');
const connectionGate = document.querySelector('#connection-gate');
const workspace = document.querySelector('#workspace');
const connectionState = document.querySelector('#connection-state');
const connectionRoute = document.querySelector('#connection-route');
const workspaceStatus = document.querySelector('#workspace-status');
const topViewLabel = document.querySelector('#top-view-label');
const performView = document.querySelector('#perform-view');
const configureView = document.querySelector('#configure-view');
const performControls = document.querySelector('#perform-controls');
const performEmpty = document.querySelector('#perform-empty');
const assignmentList = document.querySelector('#assignment-list');
const configureCapacity = document.querySelector('#configure-capacity');
const performConfigure = document.querySelector('#perform-configure');
const performFirstConfigure = document.querySelector('#perform-first-configure');
const configureAdd = document.querySelector('#configure-add');
const navPerform = document.querySelector('#nav-perform');
const navConfigure = document.querySelector('#nav-configure');
let midi;
let output;
const inputHandlers = new Map();
const outputEchoes = new Map();
const TOGGLE_THRESHOLD = 64;
let learningAssignmentIndex = null;
let activeView = 'perform';
let selectedAssignmentIndex = 0;

function createRuntimeState() {
  return {
    previousActive: false,
    toggleOn: false,
    liveTargetValue: null,
    liveMidiValue: null,
  };
}

const runtimeState = Array.from({ length: ASSIGNMENT_COUNT }, createRuntimeState);
const liveValueControls = new Map();

function isValidAssignCC(value) {
  return Number.isInteger(value) && ASSIGN_CC_NUMBERS.includes(value);
}

function sourceKey(source) {
  return source.type === 'midi-cc' ? `midi-cc:${source.cc}` : `controller:${source.id}`;
}

function sourceFromKey(key) {
  if (key.startsWith('midi-cc:')) {
    const cc = Number(key.slice('midi-cc:'.length));
    return isValidAssignCC(cc) ? { type: 'midi-cc', cc } : null;
  }
  if (key.startsWith('controller:')) {
    const id = key.slice('controller:'.length);
    return SOURCE_CONTROLLERS.some(([sourceId]) => sourceId === id) ? { type: 'controller', id } : null;
  }
  return null;
}

function targetFromId(id) {
  const item = targetDefinitionMap.get(id);
  return item ? { type: item.type, id: item.id, ...(item.type === 'midi-cc' ? { cc: item.cc } : {}) } : null;
}

function targetDefinition(target) {
  return targetDefinitionMap.get(target.id);
}

function valueForDefinition(item, value, fallback) {
  const match = item.values.find(candidate => String(candidate) === String(value));
  return match === undefined ? fallback : match;
}

function defaultAssignment(index = 0) {
  const target = targetFromId('KIT');
  const item = targetDefinition(target);
  return {
    enabled: false,
    source: { type: 'controller', id: SOURCE_CONTROLLERS[index % SOURCE_CONTROLLERS.length][0] },
    sourceMode: 'MOMENT',
    target,
    targetMin: item.defaultMin,
    targetMax: item.defaultMax,
  };
}

function normalizeAssignment(value, index = 0) {
  const fallback = defaultAssignment(index);
  if (!value || typeof value !== 'object') return fallback;
  const source = value.source && sourceFromKey(sourceKey(value.source));
  const target = value.target && targetFromId(value.target.id);
  const item = target ? targetDefinition(target) : targetDefinition(fallback.target);
  return {
    enabled: value.enabled === true,
    source: source || fallback.source,
    sourceMode: SOURCE_MODES.includes(value.sourceMode) ? value.sourceMode : fallback.sourceMode,
    target: target || fallback.target,
    targetMin: valueForDefinition(item, value.targetMin, item.defaultMin),
    targetMax: valueForDefinition(item, value.targetMax, item.defaultMax),
  };
}

function migrateLegacyControl(control, index) {
  const migrated = defaultAssignment(index);
  const namedTarget = typeof control.label === 'string' ? targetDefinitionByLabel.get(control.label) : null;
  const ccTarget = isValidAssignCC(control.cc) ? targetFromId(`MIDI_CC_${control.cc}`) : null;
  migrated.target = namedTarget ? targetFromId(namedTarget.id) : (ccTarget || migrated.target);
  const item = targetDefinition(migrated.target);
  migrated.targetMin = item.defaultMin;
  migrated.targetMax = valueForDefinition(item, control.value, item.defaultMax);
  return migrated;
}

function loadSettings() {
  const defaults = {
    inputChannel: 1,
    outputChannel: 1,
    assignments: Array.from({ length: ASSIGNMENT_COUNT }, (_, index) => defaultAssignment(index)),
  };
  try {
    const saved = JSON.parse(
      localStorage.getItem(storageKey) ||
      localStorage.getItem('rclooper-settings-v1') ||
      'null',
    );
    if (!saved || typeof saved !== 'object') return defaults;
    const assignments = Array.isArray(saved.assignments)
      ? saved.assignments.map((item, index) => normalizeAssignment(item, index)).slice(0, ASSIGNMENT_COUNT)
      : Array.isArray(saved.controls)
        ? saved.controls.slice(0, ASSIGNMENT_COUNT).map((item, index) => migrateLegacyControl(item, index))
        : [];
    while (assignments.length < ASSIGNMENT_COUNT) assignments.push(defaultAssignment(assignments.length));
    const legacyChannel = Number.isInteger(saved.channel) && saved.channel >= 1 && saved.channel <= 16
      ? saved.channel
      : 1;
    return {
      inputChannel: Number.isInteger(saved.inputChannel) && saved.inputChannel >= 1 && saved.inputChannel <= 16
        ? saved.inputChannel
        : legacyChannel,
      outputChannel: Number.isInteger(saved.outputChannel) && saved.outputChannel >= 1 && saved.outputChannel <= 16
        ? saved.outputChannel
        : legacyChannel,
      assignments,
    };
  } catch {
    return defaults;
  }
}

let settings = loadSettings();

function parseMidiMessage(data) {
  if (!data || data.length < 3) return null;
  const statusByte = Number(data[0]);
  const cc = Number(data[1]);
  const value = Number(data[2]);
  if (!Number.isInteger(statusByte) || !Number.isInteger(cc) || !Number.isInteger(value) ||
      statusByte < 0 || statusByte > 255 || cc < 0 || cc > 127 || value < 0 || value > 127) {
    return null;
  }
  if ((statusByte & 0xf0) !== 0xb0) return null;
  return {
    type: 'cc',
    channel: (statusByte & 0x0f) + 1,
    cc,
    value,
  };
}

function targetRange(assignment) {
  const item = targetDefinition(assignment.target);
  const minIndex = item.values.findIndex(value => String(value) === String(assignment.targetMin));
  const maxIndex = item.values.findIndex(value => String(value) === String(assignment.targetMax));
  if (minIndex < 0 || maxIndex < 0) {
    return { item, values: [item.defaultMin], startIndex: 0, endIndex: 0 };
  }
  const step = minIndex <= maxIndex ? 1 : -1;
  const values = [];
  for (let index = minIndex; ; index += step) {
    values.push(item.values[index]);
    if (index === maxIndex) break;
  }
  return { item, values, startIndex: minIndex, endIndex: maxIndex };
}

function mapMidiToTargetValue(assignment, midiValue) {
  const range = targetRange(assignment);
  const ratio = Math.max(0, Math.min(127, Number(midiValue))) / 127;
  const index = Math.round((range.values.length - 1) * ratio);
  return range.values[index];
}

function mapTargetValueToMidi(assignment, targetValue) {
  const range = targetRange(assignment);
  const targetIndex = range.values.findIndex(value => String(value) === String(targetValue));
  if (targetIndex < 0 || range.values.length <= 1) return 0;
  return Math.round((targetIndex / (range.values.length - 1)) * 127);
}

function resolveTargetValue(assignment, sourceValue) {
  return mapMidiToTargetValue(assignment, sourceValue);
}

function evaluateAssignments(assignments, midiEvent, channel, state = runtimeState) {
  if (!midiEvent || midiEvent.type !== 'cc' || midiEvent.channel !== channel) return [];
  return assignments.flatMap((assignment, index) => {
    const runtime = state[index];
    if (!assignment.enabled || assignment.source.type !== 'midi-cc' || assignment.source.cc !== midiEvent.cc) {
      runtime.previousActive = false;
      return [];
    }

    const internalTarget = assignment.target.type !== 'midi-cc';
    let targetValue;
    if (assignment.sourceMode === 'TOGGLE') {
      const active = midiEvent.value >= TOGGLE_THRESHOLD;
      if (!active) {
        runtime.previousActive = false;
        if (!internalTarget) return [];
      }
      if (active) {
        if (runtime.previousActive && !internalTarget) return [];
        if (!runtime.previousActive) runtime.toggleOn = !runtime.toggleOn;
        runtime.previousActive = true;
        targetValue = runtime.toggleOn ? assignment.targetMax : assignment.targetMin;
      } else {
        targetValue = assignment.targetMin;
      }
    } else {
      runtime.previousActive = midiEvent.value >= TOGGLE_THRESHOLD;
      targetValue = resolveTargetValue(assignment, midiEvent.value);
    }

    return [{
      assignmentIndex: index,
      sourceCC: midiEvent.cc,
      sourceValue: midiEvent.value,
      target: assignment.target,
      targetValue,
      targetMin: assignment.targetMin,
      targetMax: assignment.targetMax,
      sourceMode: assignment.sourceMode,
      passthrough: internalTarget,
      liveTargetValue: internalTarget ? mapMidiToTargetValue(assignment, midiEvent.value) : null,
    }];
  });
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
  if (workspaceStatus) workspaceStatus.textContent = message;
}

function addOptions(select, options, selectedValue) {
  for (const [value, label] of options) select.add(new Option(label, value));
  select.value = String(selectedValue);
}

function sourceOptions() {
  return [
    ...SOURCE_CONTROLLERS.map(([id, label]) => [`controller:${id}`, label]),
    ...ASSIGN_CC_NUMBERS.map(cc => [`midi-cc:${cc}`, `CC #${cc}`]),
  ];
}

function targetOptions() {
  return [...targetDefinitionMap.values()].map(item => [item.id, item.label]);
}

function renderTargetRange(select, assignment, field) {
  const item = targetDefinition(assignment.target);
  const currentValue = valueForDefinition(item, assignment[field], item[field === 'targetMin' ? 'defaultMin' : 'defaultMax']);
  select.replaceChildren();
  for (const value of item.values) select.add(new Option(String(value), String(value)));
  select.value = String(currentValue);
  assignment[field] = currentValue;
}

function updateAssignment(index, field, value) {
  const assignment = settings.assignments[index];
  if (field === 'source' || field === 'sourceMode' || field === 'target') {
    runtimeState[index] = createRuntimeState();
  }
  if (field === 'source' && learningAssignmentIndex === index) learningAssignmentIndex = null;
  if (field === 'enabled') assignment.enabled = value === 'ON';
  else if (field === 'source') assignment.source = sourceFromKey(value) || assignment.source;
  else if (field === 'sourceMode') assignment.sourceMode = SOURCE_MODES.includes(value) ? value : assignment.sourceMode;
  else if (field === 'target') {
    const target = targetFromId(value);
    if (target) {
      assignment.target = target;
      const item = targetDefinition(target);
      assignment.targetMin = valueForDefinition(item, assignment.targetMin, item.defaultMin);
      assignment.targetMax = valueForDefinition(item, assignment.targetMax, item.defaultMax);
    }
  } else {
    const item = targetDefinition(assignment.target);
    assignment[field] = valueForDefinition(item, value, item[field === 'targetMin' ? 'defaultMin' : 'defaultMax']);
  }
  save();
  render();
}

function sendControlChange(cc, value) {
  if (!output || !isValidAssignCC(cc)) return false;
  const midiValue = Math.max(0, Math.min(127, Math.round(Number(value))));
  if (!Number.isInteger(midiValue)) return false;
  try {
    output.send([0xb0 + settings.outputChannel - 1, cc, midiValue]);
  } catch {
    setStatus('MIDI output send failed.');
    return false;
  }
  outputEchoes.set(`${settings.outputChannel}:${cc}:${midiValue}`, Date.now() + 250);
  return true;
}

function isRecentOutputEcho(event) {
  const key = `${event.channel}:${event.cc}:${event.value}`;
  const expires = outputEchoes.get(key);
  if (!expires) return false;
  if (expires <= Date.now()) {
    outputEchoes.delete(key);
    return false;
  }
  return true;
}

function renderInputStatus(event, inputName = '', note = '') {
  if (!event) {
    inputStatus.textContent = 'No MIDI input connected';
    return;
  }
  const validity = isValidAssignCC(event.cc) ? '' : '  ·  not available for RC-500 ASSIGN';
  inputStatus.textContent = `Input: ${inputName || 'MIDI'}  ·  CH ${event.channel}  ·  CC ${event.cc}  ·  ${event.value}${validity}${note}`;
}

function renderAssignmentResults(results, event, input) {
  if (!results.length) return;
  assignmentResult.replaceChildren();
  for (const result of results) {
    const item = targetDefinition(result.target);
    const block = document.createElement('div');
    block.className = 'assignment-event';
    const title = document.createElement('strong');
    title.textContent = `ASSIGN ${result.assignmentIndex + 1} matched`;
    const incoming = document.createElement('div');
    incoming.textContent = `IN  ${input.name || 'MIDI input'} · CH ${event.channel} · CC${result.sourceCC} = ${result.sourceValue}`;
    block.append(title, incoming);
    const outcome = document.createElement('div');
    let setup;
    if (result.target.type === 'midi-cc') {
      outcome.textContent = `OUT ${output?.name || 'No MIDI output selected'} · CH ${settings.outputChannel} · CC${result.target.cc} = ${result.targetValue}`;
    } else {
      outcome.textContent = result.sent
        ? `OUT ${output?.name || 'No MIDI output selected'} · CH ${settings.outputChannel} · CC${result.sourceCC} = ${result.sourceValue} · Sent`
        : 'OUT  Not sent: MIDI output unavailable';
      setup = document.createElement('div');
      setup.textContent = `RC-500 ASSIGN  CC${result.sourceCC} -> ${item.label}  ·  ${result.targetMin} -> ${result.targetMax}`;
      const resolved = document.createElement('div');
      resolved.textContent = `RESOLVED  ${item.label} -> ${result.liveTargetValue}`;
      block.append(resolved);
    }
    block.append(outcome);
    if (setup) block.append(setup);
    assignmentResult.append(block);
  }
}

function syncLiveValue(index, targetValue, midiValue) {
  const runtime = runtimeState[index];
  runtime.liveTargetValue = targetValue;
  runtime.liveMidiValue = midiValue;
  const control = liveValueControls.get(index);
  if (!control) return;
  control.select.value = String(targetValue);
  control.midiValue.textContent = `CC #${control.assignment.source.cc} = ${midiValue}`;
}

function renderWebAssignmentResult(index, assignment, targetValue, midiValue) {
  assignmentResult.replaceChildren();
  const item = targetDefinition(assignment.target);
  const block = document.createElement('div');
  block.className = 'assignment-event';
  const title = document.createElement('strong');
  title.textContent = `ASSIGN ${index + 1}`;
  const action = document.createElement('div');
  action.textContent = `WEB CONTROL  ${item.label} -> ${targetValue}`;
  const outcome = document.createElement('div');
  outcome.textContent = `OUT ${output?.name || 'No MIDI output selected'} · CH ${settings.outputChannel} · CC${assignment.source.cc} = ${midiValue}`;
  block.append(title, action, outcome);
  assignmentResult.append(block);
}

function cancelLearn(message = 'MIDI Learn canceled.') {
  if (learningAssignmentIndex === null) return;
  learningAssignmentIndex = null;
  setStatus(message);
  render();
}

function toggleLearn(index) {
  if (learningAssignmentIndex === index) {
    cancelLearn();
    return;
  }
  if (settings.assignments[index].source.type !== 'midi-cc') return;
  learningAssignmentIndex = index;
  setStatus(`ASSIGN ${index + 1}: waiting for a valid MIDI CC...`);
  render();
}

function handleMidiMessage(message, input) {
  const event = parseMidiMessage(message.data);
  if (!event) return;
  if (inputSelect.value !== input.id) return;
  renderInputStatus(event, input.name || 'MIDI input');
  if (isRecentOutputEcho(event)) return;
  if (learningAssignmentIndex !== null) {
    const index = learningAssignmentIndex;
    if (event.channel !== settings.inputChannel) {
      renderInputStatus(event, input.name || 'MIDI input', `  ·  Ignored: listening on CH ${settings.inputChannel}`);
      setStatus(`Ignoring CH ${event.channel}, waiting for CH ${settings.inputChannel}.`);
      return;
    }
    if (!isValidAssignCC(event.cc)) {
      setStatus(`CC #${event.cc} received, but RC-500 ASSIGN does not support this CC.`);
      return;
    }
    settings.assignments[index].source = { type: 'midi-cc', cc: event.cc };
    runtimeState[index] = createRuntimeState();
    learningAssignmentIndex = null;
    save();
    setStatus(`ASSIGN ${index + 1} learned CC #${event.cc}.`);
    render();
    return;
  }
  if (event.channel !== settings.inputChannel) {
    renderInputStatus(event, input.name || 'MIDI input', `  ·  Ignored: listening on CH ${settings.inputChannel}`);
    return;
  }
  const results = evaluateAssignments(settings.assignments, event, settings.inputChannel);
  const passthroughMessages = new Set();
  for (const result of results) {
    if (result.target.type === 'midi-cc') {
      result.sent = sendControlChange(result.target.cc, result.targetValue);
    } else if (result.passthrough) {
      const key = `${settings.outputChannel}:${result.sourceCC}:${result.sourceValue}`;
      if (!passthroughMessages.has(key)) {
        passthroughMessages.add(key);
        result.sent = sendControlChange(result.sourceCC, result.sourceValue);
      } else {
        result.sent = true;
        result.deduplicated = true;
      }
    }
  }
  for (const result of results) {
    if (result.passthrough) {
      syncLiveValue(result.assignmentIndex, result.liveTargetValue, result.sourceValue);
    }
  }
  renderAssignmentResults(results, event, input);
}

function handleLiveValueChange(index, targetValue) {
  const assignment = settings.assignments[index];
  if (!assignment.enabled || assignment.source.type !== 'midi-cc' || assignment.target.type === 'midi-cc') return;
  const midiValue = mapTargetValueToMidi(assignment, targetValue);
  syncLiveValue(index, targetValue, midiValue);
  if (!output) {
    setStatus('Not sent: MIDI output unavailable.');
    return;
  }
  if (sendControlChange(assignment.source.cc, midiValue)) {
    renderWebAssignmentResult(index, assignment, targetValue, midiValue);
    setStatus(`Sent ASSIGN ${index + 1} ${assignment.target.id} via CC #${assignment.source.cc}.`);
  } else {
    setStatus('Not sent: MIDI output unavailable.');
  }
}

function createLiveValueControl(index, assignment) {
  const range = targetRange(assignment);
  const runtime = runtimeState[index];
  const select = document.createElement('select');
  select.className = 'live-value-select';
  select.setAttribute('aria-label', `Live value for ASSIGN ${index + 1}`);
  for (const value of range.values) select.add(new Option(String(value), String(value)));
  const currentValue = range.values.some(value => String(value) === String(runtime.liveTargetValue))
    ? runtime.liveTargetValue
    : range.values[0];
  select.value = String(currentValue);
  const midiValue = document.createElement('small');
  midiValue.className = 'live-value-midi';
  const currentMidiValue = runtime.liveMidiValue ?? mapTargetValueToMidi(assignment, currentValue);
  midiValue.textContent = `CC #${assignment.source.cc} = ${currentMidiValue}`;
  select.addEventListener('change', () => handleLiveValueChange(index, select.value));
  liveValueControls.set(index, { select, midiValue, assignment });
  return { select, midiValue };
}

function createAssignmentSelect(index, field, value) {
  const select = document.createElement('select');
  select.setAttribute('aria-label', `${field} for ASSIGN ${index + 1}`);
  if (field === 'enabled') addOptions(select, [['OFF', 'OFF'], ['ON', 'ON']], value ? 'ON' : 'OFF');
  if (field === 'source') addOptions(select, sourceOptions(), sourceKey(value));
  if (field === 'sourceMode') addOptions(select, SOURCE_MODES.map(mode => [mode, mode]), value);
  if (field === 'target') addOptions(select, targetOptions(), value.id);
  if (field === 'targetMin' || field === 'targetMax') renderTargetRange(select, settings.assignments[index], field);
  select.addEventListener('change', () => updateAssignment(index, field, select.value));
  return select;
}

function addAssignmentField(container, label, control, note = '') {
  const field = document.createElement('div');
  field.className = 'assignment-field';
  const heading = document.createElement('span');
  heading.className = 'assignment-field-label';
  heading.textContent = label;
  field.append(heading, control);
  if (note) {
    const detail = document.createElement('small');
    detail.textContent = note;
    field.append(detail);
  }
  container.append(field);
}

function renderRouteSummary() {
  const input = midi?.inputs.get(inputSelect.value);
  const outputDevice = midi?.outputs.get(outputSelect.value);
  routeInputDevice.textContent = input?.name || 'No MIDI input selected';
  routeInputChannel.textContent = `CH ${settings.inputChannel}`;
  routeOutputDevice.textContent = outputDevice?.name || 'No MIDI output selected';
  routeOutputChannel.textContent = `CH ${settings.outputChannel}`;
}

function setActiveView(view) {
  activeView = view;
  const isPerform = view === 'perform';
  navPerform.classList.toggle('active', isPerform);
  navConfigure.classList.toggle('active', !isPerform);
  topViewLabel.textContent = 'MIDI WORKSPACE';
}

function openConfigure(index) {
  selectedAssignmentIndex = index;
  setActiveView('configure');
  render();
  configureView.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function firstAvailableAssignment() {
  const index = settings.assignments.findIndex(assignment => !assignment.enabled);
  return index < 0 ? null : index;
}

function createAssignmentEditor(index) {
  const assignment = settings.assignments[index];
  const item = targetDefinition(assignment.target);
  const editor = document.createElement('article');
  editor.className = 'assignment-editor';

  const heading = document.createElement('div');
  heading.className = 'editor-heading';
  const title = document.createElement('div');
  title.innerHTML = `<span class="section-kicker">EDIT CONTROL ${index + 1}</span><h2>Listen, control, send<span>.</span></h2>`;
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'button button-secondary';
  close.textContent = 'Close editor';
  close.addEventListener('click', () => {
    selectedAssignmentIndex = null;
    render();
  });
  heading.append(title, close);
  editor.append(heading);

  const listen = document.createElement('section');
  listen.className = 'editor-section';
  listen.innerHTML = '<h3>1. LISTEN FOR</h3>';
  const sourceControl = document.createElement('div');
  sourceControl.className = 'source-control';
  sourceControl.append(createAssignmentSelect(index, 'source', assignment.source));
  if (assignment.source.type === 'midi-cc') {
    const learn = document.createElement('button');
    learn.type = 'button';
    learn.className = learningAssignmentIndex === index ? 'learn-button learning' : 'learn-button';
    learn.textContent = learningAssignmentIndex === index ? 'Waiting...' : 'Learn';
    learn.setAttribute('aria-label', `Learn MIDI CC for ASSIGN ${index + 1}`);
    learn.addEventListener('click', () => toggleLearn(index));
    sourceControl.append(learn);
  }
  addAssignmentField(listen, 'SOURCE', sourceControl, assignment.source.type === 'midi-cc'
    ? `MIDI INPUT · ${midi?.inputs.get(inputSelect.value)?.name || 'No input selected'} · CH ${settings.inputChannel}`
    : 'RC-500 controller source');

  const control = document.createElement('section');
  control.className = 'editor-section';
  control.innerHTML = '<h3>2. CONTROL</h3>';
  addAssignmentField(control, 'TARGET', createAssignmentSelect(index, 'target', assignment.target), item.type === 'midi-cc'
    ? `MIDI OUTPUT · CH ${settings.outputChannel}`
    : 'RC-500 target interpreted by the physical pedal');
  const range = document.createElement('div');
  range.className = 'assignment-range';
  addAssignmentField(range, 'MIN', createAssignmentSelect(index, 'targetMin', assignment.targetMin));
  addAssignmentField(range, 'MAX', createAssignmentSelect(index, 'targetMax', assignment.targetMax));
  control.append(range);

  const behavior = document.createElement('section');
  behavior.className = 'editor-section';
  behavior.innerHTML = '<h3>3. BEHAVIOR</h3>';
  addAssignmentField(behavior, 'STATUS', createAssignmentSelect(index, 'enabled', assignment.enabled));
  addAssignmentField(behavior, 'MODE', createAssignmentSelect(index, 'sourceMode', assignment.sourceMode), 'Continuous mappings use MOMENT; TOGGLE remains available.');

  const outputSection = document.createElement('section');
  outputSection.className = 'editor-section editor-output';
  outputSection.innerHTML = '<h3>4. OUTPUT</h3>';
  const outputNote = document.createElement('p');
  outputNote.textContent = assignment.source.type === 'midi-cc'
    ? item.type === 'midi-cc'
      ? `Send target CC #${item.cc} to ${midi?.outputs.get(outputSelect.value)?.name || 'the selected MIDI output'} · CH ${settings.outputChannel}.`
      : `Pass CC #${assignment.source.cc} unchanged to ${midi?.outputs.get(outputSelect.value)?.name || 'the selected MIDI output'} · CH ${settings.outputChannel}.`
    : 'This RC-500 controller source is configured on the physical pedal; the browser receives no matching event.';
  outputSection.append(outputNote);

  if (assignment.source.type === 'midi-cc' && item.type !== 'midi-cc') {
    const setup = document.createElement('div');
    setup.className = 'physical-setup';
    setup.innerHTML = '<h3>5. RC-500 SETUP REQUIRED</h3>';
    const setupText = document.createElement('p');
    setupText.textContent = `ASSIGN ${index + 1}: ${assignment.enabled ? 'ON' : 'OFF'} · SOURCE CC #${assignment.source.cc} · TARGET ${item.label} · ${assignment.targetMin} -> ${assignment.targetMax}`;
    setup.append(setupText);
    editor.append(listen, control, behavior, outputSection, setup);
  } else {
    editor.append(listen, control, behavior, outputSection);
  }
  return editor;
}

function renderAssignmentList() {
  assignmentList.replaceChildren();
  settings.assignments.forEach((assignment, index) => {
    const item = targetDefinition(assignment.target);
    const row = document.createElement('div');
    row.className = assignment.enabled ? 'assignment-list-row is-on' : 'assignment-list-row is-off';
    const number = document.createElement('strong');
    number.textContent = String(index + 1);
    const state = document.createElement('button');
    state.type = 'button';
    state.className = 'assignment-toggle';
    state.textContent = assignment.enabled ? 'ON' : 'OFF';
    state.setAttribute('aria-label', `${assignment.enabled ? 'Disable' : 'Enable'} control ${index + 1}`);
    state.addEventListener('click', () => updateAssignment(index, 'enabled', assignment.enabled ? 'OFF' : 'ON'));
    const route = document.createElement('div');
    route.className = 'assignment-list-route';
    route.textContent = assignment.enabled || assignment.source.type === 'midi-cc'
      ? `${assignment.source.type === 'midi-cc' ? `CC #${assignment.source.cc}` : item.label} -> ${item.type === 'midi-cc' ? `CC #${item.cc}` : item.label}`
      : 'Not configured';
    const value = document.createElement('small');
    const runtime = runtimeState[index];
    value.textContent = assignment.enabled && runtime.liveTargetValue !== null
      ? String(runtime.liveTargetValue)
      : assignment.enabled ? 'Ready' : '';
    const action = document.createElement('button');
    action.type = 'button';
    action.className = 'button button-secondary assignment-edit';
    action.textContent = assignment.enabled ? 'Edit' : 'Set up';
    action.setAttribute('aria-label', `${assignment.enabled ? 'Edit' : 'Set up'} control ${index + 1}`);
    action.addEventListener('click', () => openConfigure(index));
    row.append(number, state, route, value, action);
    assignmentList.append(row);
  });
}

function renderPerformControls() {
  performControls.replaceChildren();
  liveValueControls.clear();
  const enabled = settings.assignments
    .map((assignment, index) => ({ assignment, index }))
    .filter(({ assignment }) => assignment.enabled);
  performEmpty.hidden = enabled.length > 0;
  for (const { assignment, index } of enabled) {
    const item = targetDefinition(assignment.target);
    const tile = document.createElement('article');
    tile.className = 'live-control-tile';
    const heading = document.createElement('div');
    heading.className = 'live-control-heading';
    const title = document.createElement('h2');
    title.textContent = item.label;
    const edit = document.createElement('button');
    edit.type = 'button';
    edit.className = 'text-button';
    edit.textContent = 'Edit';
    edit.addEventListener('click', () => openConfigure(index));
    heading.append(title, edit);
    tile.append(heading);
    if (assignment.source.type === 'midi-cc' && item.type !== 'midi-cc') {
      const live = createLiveValueControl(index, assignment);
      const liveControl = document.createElement('div');
      liveControl.className = 'perform-live-control';
      liveControl.append(live.select, live.midiValue);
      tile.append(liveControl);
    } else {
      const description = document.createElement('strong');
      description.textContent = assignment.source.type === 'midi-cc'
        ? `CC #${assignment.source.cc} -> CC #${item.cc}`
        : 'RC-500 controller source';
      tile.append(description);
    }
    const path = document.createElement('p');
    path.textContent = assignment.source.type === 'midi-cc'
      ? `${midi?.inputs.get(inputSelect.value)?.name || 'MIDI input'} · CH ${settings.inputChannel} · CC #${assignment.source.cc}  →  ${midi?.outputs.get(outputSelect.value)?.name || 'MIDI output'} · CH ${settings.outputChannel}`
      : 'Configured on the physical RC-500';
    tile.append(path);
    performControls.append(tile);
  }
}

function renderPads() {
  pads.replaceChildren();
  settings.assignments.forEach((assignment, index) => {
    if (!assignment.enabled || assignment.target.type !== 'midi-cc') return;
    const item = targetDefinition(assignment.target);
    const pad = document.createElement('button');
    pad.type = 'button';
    pad.className = 'pad';
    pad.disabled = !output;
    pad.setAttribute('aria-label', `Test MIDI CC target for control ${index + 1}`);
    pad.textContent = `Control ${index + 1} · ${item.label}`;
    pad.addEventListener('click', () => {
      if (sendControlChange(assignment.target.cc, assignment.targetMax)) {
        setStatus(`Tested ${item.label}, value ${assignment.targetMax} on channel ${settings.outputChannel}.`);
      }
    });
    pads.append(pad);
  });
}

function renderRouteSummary() {
  const input = midi?.inputs.get(inputSelect.value);
  const outputDevice = midi?.outputs.get(outputSelect.value);
  routeInputDevice.textContent = input?.name || 'No MIDI input selected';
  routeInputChannel.textContent = `CH ${settings.inputChannel}`;
  routeOutputDevice.textContent = outputDevice?.name || 'No MIDI output selected';
  routeOutputChannel.textContent = `CH ${settings.outputChannel}`;
  const ready = Boolean(input && output);
  connectionState.textContent = ready ? 'MIDI ready' : 'MIDI enabled · setup needed';
  connectionRoute.textContent = ready
    ? `${input.name || 'MIDI input'} · CH ${settings.inputChannel} → ${outputDevice.name || 'MIDI output'} · CH ${settings.outputChannel}`
    : 'Select an input and output to begin.';
}

function render() {
  inputChannel.value = settings.inputChannel;
  outputChannel.value = settings.outputChannel;
  const enabled = Boolean(midi);
  connectionGate.hidden = enabled;
  workspace.hidden = !enabled;
  renderRouteSummary();
  renderPerformControls();
  renderAssignmentList();
  assignmentCards.replaceChildren();
  if (selectedAssignmentIndex !== null) {
    assignmentCards.append(createAssignmentEditor(selectedAssignmentIndex));
  } else {
    const placeholder = document.createElement('div');
    placeholder.className = 'editor-placeholder';
    placeholder.textContent = 'Select Edit or Set up to work on one control.';
    assignmentCards.append(placeholder);
  }
  configureCapacity.hidden = firstAvailableAssignment() !== null;
  renderPads();
  surfaceStatus.textContent = output ? 'OUTPUT SELECTED' : 'OFFLINE';
  setActiveView(activeView);
}

function updateInputs() {
  const selected = inputSelect.value;
  const connectedInputs = [...midi.inputs.values()].filter(input => input.state === 'connected');
  const selectedStillConnected = connectedInputs.some(input => input.id === selected);
  inputSelect.replaceChildren(new Option('No MIDI input', ''));
  for (const input of connectedInputs) {
    inputSelect.add(new Option(input.name || 'Unnamed MIDI input', input.id));
    if (!inputHandlers.has(input.id)) {
      const handler = message => handleMidiMessage(message, input);
      input.addEventListener('midimessage', handler);
      inputHandlers.set(input.id, { input, handler });
    }
  }
  for (const [id, entry] of inputHandlers) {
    if (!connectedInputs.some(input => input.id === id)) {
      entry.input.removeEventListener('midimessage', entry.handler);
      inputHandlers.delete(id);
    }
  }
  inputSelect.value = selectedStillConnected ? selected : (connectedInputs[0]?.id || '');
  inputSelect.disabled = connectedInputs.length === 0;
  inputStatus.textContent = connectedInputs.length
    ? `Listening to ${connectedInputs.length} MIDI input${connectedInputs.length === 1 ? '' : 's'}`
    : 'No MIDI input connected';
}

function updateMidiPorts() {
  const previousInput = inputSelect.value;
  updateInputs();
  const inputDisconnected = previousInput && inputSelect.value !== previousInput;
  const selected = outputSelect.value;
  outputSelect.replaceChildren(new Option('Select MIDI output', ''));
  for (const port of midi.outputs.values()) {
    if (port.state === 'connected') outputSelect.add(new Option(port.name || 'Unnamed MIDI output', port.id));
  }
  outputSelect.value = [...outputSelect.options].some(option => option.value === selected) ? selected : '';
  output = midi.outputs.get(outputSelect.value);
  outputSelect.disabled = outputSelect.options.length === 1;
  setStatus(output ? `Connected to ${output.name || 'MIDI output'}.` : 'Select a MIDI output to send commands.');
  if (inputDisconnected && learningAssignmentIndex !== null) {
    learningAssignmentIndex = null;
    setStatus('Selected MIDI input disconnected. MIDI Learn canceled.');
  }
  render();
}

let midiRequest;
async function enableMidi() {
  if (midi) return;
  if (!navigator.requestMIDIAccess) {
    setStatus('Web MIDI is unavailable. Use a supported browser on localhost or HTTPS.');
    return;
  }
  if (midiRequest) return midiRequest;
  setStatus('Requesting MIDI access...');
  midiRequest = (async () => {
  try {
    midi = await navigator.requestMIDIAccess();
    midi.onstatechange = updateMidiPorts;
    connect.textContent = 'MIDI enabled';
    connect.disabled = true;
    updateMidiPorts();
  } catch {
    setStatus('MIDI access was not granted. Check your browser permissions and try again.');
  } finally {
    midiRequest = null;
  }
  })();
  return midiRequest;
}

connect.addEventListener('click', enableMidi);

outputSelect.addEventListener('change', updateMidiPorts);
inputSelect.addEventListener('change', () => {
  const input = midi?.inputs.get(inputSelect.value);
  inputStatus.textContent = input
    ? `Listening to ${input.name || 'MIDI input'}`
    : 'No MIDI input connected';
  renderRouteSummary();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && learningAssignmentIndex !== null) cancelLearn();
});
function updateChannel(setting, input) {
  const value = Number(input.value);
  if (input.value !== '' && Number.isInteger(value) && value >= 1 && value <= 16) settings[setting] = value;
  save();
  render();
}

inputChannel.addEventListener('change', () => updateChannel('inputChannel', inputChannel));
outputChannel.addEventListener('change', () => updateChannel('outputChannel', outputChannel));
navPerform.addEventListener('click', () => {
  setActiveView('perform');
  performView.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
navConfigure.addEventListener('click', () => {
  setActiveView('configure');
  configureView.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
function openFirstAvailable() {
  const index = firstAvailableAssignment();
  if (index === null) {
    setActiveView('configure');
    setStatus('All 8 assignment slots are in use.');
    return;
  }
  openConfigure(index);
}
performConfigure.addEventListener('click', openFirstAvailable);
performFirstConfigure.addEventListener('click', openFirstAvailable);
configureAdd.addEventListener('click', openFirstAvailable);
renderInputStatus(null);
render();
enableMidi();
