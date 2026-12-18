import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import {
  BILLING_CODES,
  MONITORING_POLICY,
  MONITORING_SOURCES,
  TIM_HF2_EVIDENCE,
} from '../src/data/remote-monitoring.ts';

const built = path => readFileSync(new URL('../dist/' + path, import.meta.url), 'utf8');
const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

test('the printable guide distinguishes the candidate from historical citations', () => {
  for (const page of ['index.html', 'tiers/index.html', 'readiness/index.html', 'rpm-billing/index.html', 'about/index.html']) {
    const html = built(page);
    assert.ok(html.includes('Guide v' + version));
    assert.match(html, /Release candidate · Synthetic exercises only/);
    assert.doesNotMatch(html, /CY2026 national amounts|Approx. reimbursement|bill the individual RPM codes plus APCM/);
  }
});

test('remote monitoring examples explain eligibility checks and distinguish trial evidence', () => {
  const html = built('rpm-billing/index.html');
  for (const code of BILLING_CODES) {
    assert.ok(html.includes(code.verification), code.code);
    assert.equal('reimbursement' in code, false);
  }
  for (const text of Object.values(MONITORING_POLICY)) assert.ok(html.includes(text), text);
  for (const { url } of MONITORING_SOURCES) assert.ok(html.includes(url), url);
  assert.match(html, /automatic transmission/);
  assert.match(html, /no incremental collections/);
  assert.match(html, /local pricing/);
  assert.match(html, /separately reportable initiating visit/);
  assert.match(html, /established patients/);
  assert.ok(html.includes(TIM_HF2_EVIDENCE.outcomes[0].outcome));
  assert.doesNotMatch(html, /\$\d|carry no physician fee schedule payment/);
});

test('resource profiles account for unknowns and real partner acceptance', () => {
  const tiers = built('tiers/index.html');
  assert.match(tiers, /Never default to Tier 1/);
  assert.match(tiers, /Rural Emergency Hospital/);
  assert.match(tiers, /Confirm a willing, appropriate alternative/);
  assert.match(tiers, /Coordinated assistance and locally verified access/);
  assert.doesNotMatch(tiers, /High-risk only|Alternative \/ family/);
  assert.doesNotMatch(tiers, /Small clinics \/ CAH|Start here\.|Full navigation \+ 340B/);
  const readiness = built('readiness/index.html');
  for (const phrase of ['both directions', 'backup', '90-day', '12 months in total', 'selected cardiologists']) {
    assert.ok(readiness.includes(phrase), phrase);
  }
  assert.match(readiness, /3 of 3 returned/);
  assert.match(readiness, /falls short of the minimum count/);
  assert.match(built('cards/index.html'), /oxygen instruction/);
  const worker = built('sw.js');
  for (const name of ['heartland-site-and-pilot.md', 'heartland-local-readiness-training.md', 'heartland-site-worksheets.pdf',
    'heartland-workload.xlsx', 'heartland-overview.pdf', 'heartland-protocol.pdf', 'heartland-resource-profiles.html']) {
    const path = 'resources/' + name;
    assert.ok(readiness.includes('/' + path));
    assert.ok(worker.includes(path), path + ' must be precached');
    assert.ok(built(path).length > 1000);
  }
});

test('resource tier and unvalidated risk score remain separate', () => {
  const html = built('risk-score/index.html');
  for (const phrase of ['site resource tiers', 'Rurality code as an input', 'To be tested',
    '1-, 2- and 3-year survival', 'Developed using 30 studies',
    'PCP follow-up within 14 days', '72-hour telehealth check', '48-hour phone follow-up',
    'The points do not express a probability']) assert.ok(html.includes(phrase), phrase);
});
