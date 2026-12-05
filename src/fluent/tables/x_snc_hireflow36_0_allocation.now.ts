import {
    Table,
    BooleanColumn,
    ChoiceColumn,
    DateTimeColumn,
    ReferenceColumn,
    StringColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_allocation = Table({
    name: 'x_snc_hireflow36_0_allocation',
    label: 'HireFlow Allocation',
    audit: true,
    schema: {
        allocation_status: ChoiceColumn({
            label: 'Allocation Status',
            choices: {
                eligible: { label: 'Eligible' },
                on_bench: { label: 'On Bench' },
                on_hold: { label: 'On Hold' },
                allocated: { label: 'Allocated' },
                pending: { label: 'Pending' },
            },
            mandatory: true,
            default: 'pending',
        }),
        approval_date: DateTimeColumn({ label: 'Approval Date' }),
        approved_by: ReferenceColumn({ label: 'Approved By', referenceTable: 'sys_user' }),
        bgv_clear: BooleanColumn({ label: 'BGV Clear', readOnly: true, default: false }),
        compliance_complete: BooleanColumn({ label: 'Compliance Complete', readOnly: true, default: false }),
        department: ReferenceColumn({ label: 'Department', referenceTable: 'cmn_department', mandatory: true }),
        eligibility_date: DateTimeColumn({ label: 'Eligibility Date' }),
        joiner: ReferenceColumn({ label: 'Joiner', referenceTable: 'x_snc_hireflow36_0_joiner', mandatory: true }),
        manager: ReferenceColumn({ label: 'Manager', referenceTable: 'sys_user', mandatory: true }),
        project_name: StringColumn({ label: 'Project Name', maxLength: 150 }),
        team_name: StringColumn({ label: 'Team Name', maxLength: 100 }),
        training_complete: BooleanColumn({ label: 'Training Complete', readOnly: true, default: false }),
    },
})
