import {
    Table,
    BooleanColumn,
    ChoiceColumn,
    DateTimeColumn,
    DecimalColumn,
    IntegerColumn,
    ReferenceColumn,
    StringColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_readiness_snapshot = Table({
    name: 'x_snc_hireflow36_0_readiness_snapshot',
    label: 'HireFlow Readiness Snapshot',
    audit: false,
    schema: {
        calculated_by: ChoiceColumn({
            label: 'Calculated By',
            choices: {
                system: { label: 'System' },
                scheduled_job: { label: 'Scheduled Job' },
                user: { label: 'User' },
            },
            mandatory: true,
        }),
        days_to_join: IntegerColumn({ label: 'Days to Join' }),
        earliest_blocker: ReferenceColumn({ label: 'Earliest Blocker', referenceTable: 'x_snc_hireflow36_0_onboarding_task' }),
        evidence_pending_count: IntegerColumn({ label: 'Evidence Pending Count', mandatory: true, default: 0 }),
        first_flagged_on: DateTimeColumn({ label: 'First Flagged On' }),
        forecast_date: DateTimeColumn({ label: 'Forecast Date' }),
        forecast_late: BooleanColumn({ label: 'Forecast Late', mandatory: true, default: false }),
        forecast_reason: StringColumn({ label: 'Forecast Reason', maxLength: 4000 }),
        forecast_status: ChoiceColumn({
            label: 'Forecast Status',
            choices: {
                on_track: { label: 'On Track' },
                at_risk: { label: 'At Risk' },
                forecast_late: { label: 'Forecast Late' },
                partial: { label: 'Partial Forecast' },
            },
        }),
        joiner: ReferenceColumn({ label: 'Joiner', referenceTable: 'x_snc_hireflow36_0_joiner', mandatory: true }),
        mandatory_pending_count: IntegerColumn({ label: 'Mandatory Pending Count', mandatory: true, default: 0 }),
        readiness_score: DecimalColumn({ label: 'Readiness Score', readOnly: true }),
        readiness_status: ChoiceColumn({
            label: 'Readiness Status',
            choices: {
                blocked: { label: 'Blocked' },
                at_risk: { label: 'At Risk' },
                on_track: { label: 'On Track' },
            },
            mandatory: true,
        }),
        run_date: DateTimeColumn({ label: 'Run Date', mandatory: true }),
        threshold: DecimalColumn({ label: 'Threshold', mandatory: true }),
    },
})
