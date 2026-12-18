// MIRROR — source of truth: heartland-app/lib/remote-monitoring/constants.ts
// Candidate v0.3.0-rc.1. Module 5 follows the app. Keep alerts in descending urgency for print.

export type SeverityLevel = 'emergency' | 'urgent' | 'same-day';

export interface RedFlagAlert {
  id: string;
  finding: string;
  action: string;
  severity: SeverityLevel;
}

export interface BillingCode {
  code: string;
  description: string;
  verification: string;
}

export interface TimHf2Outcome {
  outcome: string;
  result: string;
}

export interface TimHf2Evidence {
  name: string;
  year: number;
  outcomes: TimHf2Outcome[];
}

export const RED_FLAG_ALERTS: RedFlagAlert[] = [
  {
    id: 'chest-pain-syncope',
    finding: 'Chest pain, syncope',
    action: 'EMERGENCY — Call 911',
    severity: 'emergency',
  },
  {
    id: 'weight-gain-5lb',
    finding: 'Weight gain ≥5 lbs in 1 week',
    action: 'Urgent evaluation within 24h',
    severity: 'urgent',
  },
  {
    id: 'sbp-low',
    finding: 'SBP <90 mmHg with symptoms',
    action: "Contact the provider. Hold GDMT only as directed by a clinician or the patient's existing clinician-written plan; do not make independent medication changes.",
    severity: 'urgent',
  },
  {
    id: 'spo2-low',
    finding: 'SpO₂ <92% at rest (if baseline normal)',
    action: 'Urgent evaluation',
    severity: 'urgent',
  },
  {
    id: 'weight-gain-3lb',
    finding: 'Weight gain ≥3 lbs in 2 days',
    action: 'Call clinic same day',
    severity: 'same-day',
  },
  {
    id: 'dyspnea',
    finding: 'New/worsening dyspnea at rest',
    action: 'Same-day evaluation',
    severity: 'same-day',
  },
];

export const BILLING_CODES: BillingCode[] = [
  {
    code: '99453',
    description: 'RPM initial setup and patient education (one-time, not monthly)',
    verification: 'Confirm device, setup, episode, consent, and payer requirements.',
  },
  {
    code: '99445',
    description: 'RPM device supply and data transmission, 2-15 days in 30 days (added in CY2026)',
    verification:
      'Confirm current monitoring-day, connected-device, and transmission rules. Not additive with 99454: bill one or the other.',
  },
  {
    code: '99454',
    description: 'RPM device supply and data transmission, 16-30 days in 30 days',
    verification:
      'Confirm current monitoring-day, connected-device, and transmission rules. Not additive with 99445: bill one or the other.',
  },
  {
    code: '99470',
    description: 'RPM treatment management, first 10 minutes (added in CY2026)',
    verification:
      'Confirm interactive communication, time, personnel, supervision, and payer rules. Not additive with 99457: bill one or the other.',
  },
  {
    code: '99457',
    description: 'RPM treatment management, first 20 minutes',
    verification:
      'Confirm interactive communication, time, personnel, supervision, and payer rules. Not additive with 99470: bill one or the other.',
  },
  {
    code: '99458',
    description: 'RPM treatment management, each additional 20 minutes',
    verification: 'Confirm incremental time and all base-code requirements.',
  },
  {
    code: '98975-98986',
    description: 'Remote therapeutic monitoring code family (expanded in CY2026)',
    verification:
      'Do not substitute RTM for RPM. Verify the specific service, device, data and payer rules. For status C, ask the Medicare Administrative Contractor about local pricing.',
  },
];

export const CMS_2026_PFS_URL =
  'https://www.cms.gov/medicare/payment/fee-schedules/physician/federal-regulation-notices/cms-1832-f';

export const CMS_2027_PFS_URL =
  'https://www.cms.gov/newsroom/fact-sheets/calendar-year-cy-2027-medicare-physician-fee-schedule-final-rule';

export const MONITORING_POLICY = {
  device:
    'Medicare remote physiologic monitoring (RPM) requires a qualifying connected device and automatic transmission. A paper diary, a phone call or manual entry alone cannot establish eligibility.',
  overlap:
    'RHCs and FQHCs should verify each service and any overlapping time or activities. Check advanced primary care management (APCM) requirements separately before including it.',
  funding:
    'Budget first with no incremental collections. Include training, devices, connectivity, staff time and backup coverage. Track amounts billed, allowed, denied and collected separately.',
  nextYear:
    'For CY2027, Medicare revises payment calculations and requires a separately reportable initiating visit when starting RPM or remote therapeutic monitoring (RTM). RTM is limited to established patients.',
} as const;

export const MONITORING_SOURCES = [
  { label: 'CMS RPM device requirements', url: 'https://www.cms.gov/medicare/coverage/telehealth/remote-patient-monitoring' },
  { label: 'CMS monitoring codes, Tables 5 and 6', url: 'https://www.cms.gov/medicare/payment/fee-schedules/physician-fee-schedule/care-management/transitional-care-management-services' },
  { label: 'CMS payment status indicators', url: 'https://www.cms.gov/help/status-indicators' },
  { label: 'CMS rural clinic and health center services', url: 'https://www.cms.gov/files/document/r13600bp.pdf#page=16' },
  { label: 'CMS CY 2026 Physician Fee Schedule', url: CMS_2026_PFS_URL },
  { label: 'CMS CY 2027 Physician Fee Schedule', url: CMS_2027_PFS_URL },
] as const;

// ==========================================================================
// TIM-HF2 Evidence — Section 5.1
// Source: reference/clinical_content.md, Module 5, Section 5.1
// ==========================================================================
export const TIM_HF2_EVIDENCE: TimHf2Evidence = {
  name: 'TIM-HF2',
  year: 2018,
  outcomes: [
    {
      // Koehler 2018: all-cause death was a secondary endpoint; the primary endpoint was days lost.
      outcome: 'All-cause mortality (secondary endpoint)',
      result: 'HR 0.70 (95% CI 0.50-0.96) \u2014 30% lower all-cause death',
    },
    {
      // TIM-HF2 primary endpoint, PMID 30153985.
      outcome: 'Days lost to unplanned CV admission or all-cause death (primary endpoint)',
      result: '4.88% vs 6.64% of days per year (remote management vs usual care)',
    },
    {
      // Prespecified 2025 analysis (Lancet Reg Health Eur): benefit rose with travel distance to the cardiologist.
      outcome: 'Key finding',
      result: 'Benefit greatest at longer travel distances to the cardiologist (prespecified 2025 analysis)',
    },
  ],
};
