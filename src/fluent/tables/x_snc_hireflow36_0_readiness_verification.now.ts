import {
    Table,
    BooleanColumn,
    ChoiceColumn,
    DateTimeColumn,
    DecimalColumn,
    ReferenceColumn,
    StringColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_readiness_verification = Table({
    name: 'x_snc_hireflow36_0_readiness_verification',
    label: 'HireFlow Readiness Verification',
    audit: false,
    schema: {
        decision_reason: StringColumn({ label: 'Decision Reason', maxLength: 4000, mandatory: true }),
        evidence_checks_passed: BooleanColumn({ label: 'Evidence Checks Passed', mandatory: true }),
        false_ready: BooleanColumn({ label: 'False Ready', mandatory: true, default: false }),
        final_score: DecimalColumn({ label: 'Final Score', readOnly: true }),
        final_status: ChoiceColumn({
            label: 'Final Status',
            choices: {
                not_ready: { label: 'Not Ready' },
                ready: { label: 'Ready' },
            },
            mandatory: true,
        }),
        joiner: ReferenceColumn({ label: 'Joiner', referenceTable: 'x_snc_hireflow36_0_joiner', mandatory: true }),
        mandatory_checks_passed: BooleanColumn({ label: 'Mandatory Checks Passed', mandatory: true }),
        recheck_date: DateTimeColumn({ label: 'Recheck Date' }),
        recheck_status: ChoiceColumn({
            label: 'Recheck Status',
            choices: {
                failed: { label: 'Failed' },
                passed: { label: 'Passed' },
            },
        }),
        snapshot: ReferenceColumn({ label: 'Snapshot', referenceTable: 'x_snc_hireflow36_0_readiness_snapshot', mandatory: true }),
        threshold: DecimalColumn({ label: 'Threshold', mandatory: true }),
        verification_date: DateTimeColumn({ label: 'Verification Date', mandatory: true }),
        verified_by: ReferenceColumn({ label: 'Verified By', referenceTable: 'sys_user' }),
    },
})
