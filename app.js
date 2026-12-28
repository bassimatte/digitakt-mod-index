'use strict';

const catalog = window.catalog;
const form = document.querySelector('#filters');
const table = document.querySelector('#entries');
const empty = document.querySelector('#empty');
const result = document.querySelector('#result');
const reset = document.querySelector('#reset');
const filters = Object.fromEntries(
  ['q', 'model', 'os', 'kind', 'proof'].map(key => [key, document.getElementById(key)])
);
const families = {
  '#digikit-modules': 'digikit',
  '#digi2core-and-its-five-mods': 'Digi2Core',
};
const parentProjects = {
  'modwerk': 'Modwerk',
  'digikit': 'digikit',
  'xslice': 'digikit',
  'digi2core-2-6-1': 'Digi2Core',
  'digimod-0-2-0': 'digimod',
  'digimod-advanced-stretching': 'digimod',
  'all-in-one-v0-3-0-beta-r2': 'All-in-One',
  'all-in-one-development-checkpoint': 'All-in-One',
  'mezclando-v1-0-0': 'Mezclando',
  'mezclando-extended': 'Mezclando',
};
const projects = new Map();
const projectByEntry = new Map();
for (const entry of catalog) {
  const name = entry.family || parentProjects[entry.id] || entry.name;
  if (!projects.has(name)) projects.set(name, []);
  projects.get(name).push(entry);
  projectByEntry.set(entry.id, name);
}
const projectOrder = [...projects.keys()].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base', numeric: true }));
const expandedProjects = new Map();
const normalize = value => value.normalize('NFKD').replace(/\p{Diacritic}/gu, '').toLowerCase();
const searchIndex = new Map(catalog.map(entry => [
  entry.id,
  normalize([entry.name, entry.author, entry.alias, projectByEntry.get(entry.id), entry.feature, entry.evidence, entry.os].join(' ')),
]));

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function anchor(label, url, className) {
  const node = element('a', label, className);
  node.href = url;
  return node;
}

function appendRich(node, text) {
  const tokens = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;
  let cursor = 0;
  for (const match of text.matchAll(tokens)) {
    const [, label, url, bold, code] = match;
    node.append(text.slice(cursor, match.index));
    if (url?.startsWith('https://')) {
      node.append(anchor(label, url));
    } else if (url && Object.hasOwn(families, url)) {
      node.append(anchor(label, '?q=' + encodeURIComponent(families[url]) + '#catalog'));
    } else if (label) {
      node.append(label);
    } else {
      node.append(element(bold ? 'strong' : 'code', bold || code));
    }
    cursor = match.index + match[0].length;
  }
  node.append(text.slice(cursor));
}

function makeRow(entry, grouped) {
  const row = element('tr');
  row.id = entry.id;
  if (grouped) row.classList.add('project-entry');
  row.setAttribute('role', 'row');
  const [project, compatibility, features, evidence, source] = Array.from({length: 5}, () => {
    const cell = row.insertCell();
    cell.setAttribute('role', 'cell');
    return cell;
  });

  project.append(element('span', entry.kind, 'meta'));
  project.append(anchor(entry.name, '#' + entry.id, 'mod-name'));
  if (entry.author) project.append(element('span', entry.author, 'meta'));

  compatibility.append(element('strong', entry.model));
  const os = element('span', '', 'meta');
  appendRich(os, entry.os);
  compatibility.append(os);

  appendRich(features, entry.feature);
  evidence.append(element('span', entry.proof, entry.proof === 'Hardware reported' ? 'badge hardware' : 'badge'));
  const notes = element('details');
  const evidenceBody = element('p');
  appendRich(evidenceBody, entry.evidence);
  notes.append(element('summary', 'Test notes'), evidenceBody);
  evidence.append(notes);

  source.append(anchor('Open ↗', entry.source.url, 'source-link'));
  source.firstChild.setAttribute('aria-label', 'Open source for ' + entry.source.label);
  if (entry.links.length) {
    const more = element('details');
    more.append(element('summary', 'More links'));
    for (const item of entry.links) {
      const p = element('p');
      p.append(anchor(item.label + ' ↗', item.url));
      more.append(p);
    }
    source.append(more);
  }
  if (entry.images?.length) {
    const gallery = element('details', '', 'project-images');
    gallery.append(element('summary', 'Images (' + entry.images.length + ')'));
    for (const item of entry.images) {
      const figure = element('figure');
      const link = anchor('', item.url);
      const image = element('img');
      image.src = item.url;
      image.alt = item.caption;
      image.loading = 'lazy';
      image.decoding = 'async';
      link.append(image);
      figure.append(link, element('figcaption', item.caption));
      gallery.append(figure);
    }
    features.append(gallery);
  }
  return row;
}

const descriptions = {
  "diginular": "Granular sample playback with up to eight grains, spray and pitch spread.",
  "digigrain": "An experimental granular sample playback machine.",
  "reslicer": "Beat-synced sample reslicing with shuffle.",
  "DigiPools": "Maps project samples across the chromatic keys.",
  "Digisophie": "Metallic percussion synthesis for the original Digitakt.",
  "STRING": "Karplus–Strong string synthesis with several excitation types.",
  "DT-FM": "A four-operator FM synthesis machine.",
  "OB-1": "An OB-1 oscillator machine for Digitakt MK1.",
  "ModelDigi": "A Model D oscillator machine for Digitakt MK1.",
  "x0x": "Bass drum synthesis based on 808 and 909 models.",
  "SAY IT": "S.A.M. speech synthesis on Digitakt MK1.",
  "NEIGHBOR": "Routes a track through another track’s processing chain.",
  "Flex+": "Routes external or track audio with pitch shifting and a scope.",
  "DigiFilter": "Per-track filter processing with six modes.",
  "Filter+": "Per-track filter processing with thirteen modes.",
  "Filter+FX": "Per-track filter and effect processing with seven modes.",
  "Tone+FX": "Master effects and performance controls.",
  "PUMP": "An SP-303 Vinyl Sim-style master compressor.",
  "DIGISEQ": "Alternative per-track sequencers, including SNAKE.",
  "DIGISNAKE": "An alternative per-track sequencer for Digitakt MK1.",
  "DIRECT JUMP": "Changes patterns on the next step or next bar.",
  "TRIG pages": "A framework for adding generators to the TRIG page.",
  "Sidecar for Digitakt": "Firmware integration for controlling an external expander.",
  "Digitakt integrated sidecar": "An experiment returning a Raspberry Pi TRX-B2 voice through a track.",
  "digihealth": "DSP acceleration and performance diagnostics.",
  "digirta": "An octave-band audio analyser.",
  "Digitakt LED Colours": "A saved LED theme editor with idle animations.",
  "CC Assignment Names": "Adds labels to MIDI CC assignments.",
  "takt1ccname": "An implementation of MIDI CC assignment labels.",
  "CC Recall": "Resends pattern MIDI CC values on reload or pattern change.",
  "Digi Perform": "Per-pattern performance macros.",
  "Euclidean Sequencing": "Generates Euclidean rhythms for audio and MIDI tracks.",
  "MIDI Retrig": "Adds MIDI note repeats.",
  "Per-step Note Accumulator": "Accumulates pitch changes each time a step plays.",
  "FX Track": "Controls effects from a MIDI track.",
  "Input Pre-Fader Sends": "Makes input effects sends independent of input level.",
  "digichain": "Shared interface support for Digi Mono and Digi Poly."
,
  'elekloader': 'A firmware builder and shared cores; released assets and development branches are listed separately.',
  'digikit': 'A patcher and runtime that loads new sound machines, effects and utilities from the card.',
  'digimod': 'A local firmware builder with selectable synthesis, polyphony, modulation and waveform tools.',
  'Digi2Core': 'A Digitakt II core supporting custom sound machines, DSP voices and alternative sequencers.',
  'Modwerk': 'A browser firmware builder and community catalog of individual modules.',
  'All-in-One': 'A Digitakt II package combining Plaits synthesis, Musical WAVE, Déjà Vu and waveform zoom.',
  'Mezclando': 'Live pattern transitions that import sounds and sequences track by track during playback.',
};
function plainText(text) {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*|\`/g, '');
}
function projectDescription(name) {
  const entry = projects.get(name)[0];
  const feature = plainText(entry.feature);
  return descriptions[name] || feature.split(/(?<=\.)\s/)[0];
}
function makeGroup(name, entries, filtered, targetId) {
  const section = element('details', '', 'project-group');
  section.open = entries.some(entry => entry.id === targetId) || (expandedProjects.get(name) ?? filtered);
  const summary = element('summary', '', 'project-summary');
  const heading = element('span', '', 'project-name');
  heading.append(element('strong', name));
  const subtitle = element('span', projectDescription(name), 'project-description');
  const models = [...new Set(entries.map(entry => entry.model))].join(' · ');
  const count = entries.length;
  const toggle = element('span', section.open ? 'Hide details' : 'Show details', 'project-action');
  summary.append(heading, subtitle, element('span', models, 'project-device'), toggle);
  const contents = element('div', '', 'project-contents');
  contents.append(element('p', count + (count === 1 ? ' item' : ' items') +
    ' · Builds, modules and tools are listed below with their requirements and test notes.', 'meta'));
  const innerTable = element('table');
  innerTable.setAttribute('role', 'table');
  innerTable.setAttribute('aria-label', name + ' items');
  const head = element('thead');
  const header = element('tr');
  for (const title of ['Build, module or tool', 'Device and stock OS', 'Features', 'Test evidence', 'Source']) {
    const cell = element('th', title);
    cell.scope = 'col';
    header.append(cell);
  }
  head.append(header);
  const body = element('tbody');
  body.append(...entries.map(entry => makeRow(entry, false)));
  innerTable.append(head, body);
  contents.append(innerTable);
  section.append(summary, contents);
  section.addEventListener('toggle', () => {
    expandedProjects.set(name, section.open);
    toggle.textContent = section.open ? 'Hide details' : 'Show details';
  });
  return section;
}

function values() {
  return Object.fromEntries(Object.entries(filters).map(([key, field]) => [key, field.value.trim()]));
}

function updateVersions(model, selected) {
  const versions = new Set(catalog.filter(entry => !model || entry.model === model).flatMap(entry => entry.versions));
  filters.os.length = 1;
  for (const version of [...versions].sort()) filters.os.add(new Option(version));
  filters.os.value = versions.has(selected) ? selected : '';
}

function render(updateUrl) {
  const current = values();
  const terms = normalize(current.q).split(/\s+/).filter(Boolean);
  const matches = catalog.filter(entry =>
    (!current.model || current.model === entry.model) &&
    (!current.os || entry.versions.includes(current.os)) &&
    (!current.kind || current.kind === entry.kind) &&
    (!current.proof || current.proof === entry.proof) &&
    terms.every(term => searchIndex.get(entry.id).includes(term))
  );
  const matchedProjects = new Map();
  for (const entry of matches) {
    const name = projectByEntry.get(entry.id);
    if (!matchedProjects.has(name)) matchedProjects.set(name, []);
    matchedProjects.get(name).push(entry);
  }
  const filtered = Object.values(current).some(Boolean);
  const targetId = location.hash.slice(1);
  table.replaceChildren();
  for (const name of projectOrder) {
    if (matchedProjects.has(name)) table.append(makeGroup(name, matchedProjects.get(name), filtered, targetId));
  }
  empty.hidden = matches.length !== 0;
  table.hidden = matches.length === 0;
  const groupCount = matchedProjects.size;
  result.textContent = groupCount + (groupCount === 1 ? ' project' : ' projects') +
    ' · ' + matches.length + ' of ' + catalog.length + ' items';
  reset.disabled = !filtered;

  if (updateUrl) {
    const url = new URL(location.href);
    for (const [key, value] of Object.entries(current)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (searchIndex.has(targetId) && !document.getElementById(targetId)) url.hash = 'catalog';
    history.replaceState(null, '', url);
  }
}

const params = new URLSearchParams(location.search);
for (const key of ['model', 'kind', 'proof']) {
  for (const value of [...new Set(catalog.map(entry => entry[key]))].sort()) {
    filters[key].add(new Option(value));
  }
  filters[key].value = params.get(key) || '';
  if (filters[key].selectedIndex === -1) filters[key].selectedIndex = 0;
}
filters.q.value = params.get('q') || '';
updateVersions(filters.model.value, params.get('os'));
form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('input', event => {
  if (event.target === filters.model) updateVersions(filters.model.value, filters.os.value);
  expandedProjects.clear();
  render(true);
});
form.addEventListener('reset', () => requestAnimationFrame(() => {
  updateVersions('', '');
  expandedProjects.clear();
  render(true);
}));
render(false);
const target = document.getElementById(location.hash.slice(1));
if (target?.matches('tbody tr')) requestAnimationFrame(() => target.scrollIntoView());
window.addEventListener('hashchange', () => {
  const row = document.getElementById(location.hash.slice(1));
  const group = row?.closest('.project-group');
  if (group) {
    group.open = true;
    row.scrollIntoView();
  }
});
