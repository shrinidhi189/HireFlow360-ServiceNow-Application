import {
    Table,
    BooleanColumn,
    ChoiceColumn,
    DateTimeColumn,
    ReferenceColumn,
    StringColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_verification_status = Table({
    name: 'x_snc_hireflow36_0_verification_status',
    label: 'HireFlow Verification Status',
    audit: true,
    schema: {
        active: BooleanColumn({ label: 'Active', mandatory: true, default: true }),
        ageing_start_time: DateTimeColumn({ label: 'Ageing Start Time' }),
        completed_at: DateTimeColumn({ label: 'Completed At' }),
        external_reference: StringColumn({ label: 'External Reference', maxLength: 100 }),
        initiated_at: DateTimeColumn({ label: 'Initiated At', mandatory: true }),
        joiner: ReferenceColumn({ label: 'Joiner', referenceTable: 'x_snc_hireflow36_0_joiner', mandatory: true }),
        remarks: StringColumn({ label: 'Remarks', maxLength: 4000 }),
        sla_due_date: DateTimeColumn({ label: 'SLA Due Date', readOnly: true }),
        state: ChoiceColumn({
            label: 'State',
            choices: {
                failed: { label: 'Failed' },
                clear: { label: 'Clear' },
                in_progress: { label: 'In Progress' },
                not_applicable: { label: 'Not Applicable' },
                discrepancy: { label: 'Discrepancy' },
            },
            mandatory: true,
            default: 'in_progress',
        }),
        submission_data: StringColumn({ label: 'Submission Data', maxLength: 4000 }),
        vendor: ReferenceColumn({ label: 'Vendor', referenceTable: 'x_snc_hireflow36_0_bgv_vendor' }),
        verification_type: ChoiceColumn({
            label: 'Verification Type',
            choices: {
                esi: { label: 'ESI' },
                pf: { label: 'PF' },
                bgv: { label: 'BGV' },
            },
            mandatory: true,
        }),
        verified_by: ReferenceColumn({ label: 'Verified By', referenceTable: 'sys_user' }),
    },
})
