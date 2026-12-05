import {
    Table,
    BooleanColumn,
    ChoiceColumn,
    DateTimeColumn,
    IntegerColumn,
    ReferenceColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_onboarding_task = Table({
    name: 'x_snc_hireflow36_0_onboarding_task',
    label: 'HireFlow Onboarding Task',
    extends: 'task',
    audit: true,
    schema: {
        bgv_vendor_completed_at: DateTimeColumn({ label: 'BGV Vendor Completed At' }),
        bgv_vendor_started_at: DateTimeColumn({ label: 'BGV Vendor Started At' }),
        evidence_verified: BooleanColumn({ label: 'Evidence Verified', mandatory: true, default: false }),
        forecast_completion_date: DateTimeColumn({ label: 'Forecast Completion Date' }),
        gate: ChoiceColumn({
            label: 'Gate',
            choices: {
                post_joining: { label: 'Post-joining' },
                day1: { label: 'Day-1 Gate' },
                allocation: { label: 'Allocation Gate' },
            },
            mandatory: true,
            default: 'day1',
        }),
        hand_off_to_hr: BooleanColumn({ label: 'Hand Off to HR', mandatory: true, default: false }),
        joiner: ReferenceColumn({ label: 'Joiner', referenceTable: 'x_snc_hireflow36_0_joiner', mandatory: true }),
        mandatory: BooleanColumn({ label: 'Mandatory', mandatory: true }),
        nudge_count: IntegerColumn({ label: 'Nudge Count', mandatory: true, default: 0 }),
        requested_on: DateTimeColumn({ label: 'Requested On' }),
        score: IntegerColumn({ label: 'Score', mandatory: true, default: 0 }),
        template_task: ReferenceColumn({ label: 'Template Task', referenceTable: 'x_snc_hireflow36_0_template_task', mandatory: true }),
        verification_status: ReferenceColumn({ label: 'Verification Status', referenceTable: 'x_snc_hireflow36_0_verification_status' }),
        weight: IntegerColumn({ label: 'Weight', mandatory: true }),
    },
})
