import {
    Table,
    ChoiceColumn,
    DateTimeColumn,
    ReferenceColumn,
    StringColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_recovery_action = Table({
    name: 'x_snc_hireflow36_0_recovery_action',
    label: 'HireFlow Recovery Action',
    audit: true,
    schema: {
        ai_recommendation: StringColumn({ label: 'AI Recommendation', maxLength: 4000, readOnly: true }),
        approval_status: ChoiceColumn({
            label: 'Approval Status',
            choices: {
                approved: { label: 'Approved' },
                pending: { label: 'Pending' },
                rejected: { label: 'Rejected' },
                not_required: { label: 'Not Required' },
            },
            mandatory: true,
            default: 'not_required',
        }),
        approved_by: ReferenceColumn({ label: 'Approved By', referenceTable: 'sys_user' }),
        assigned_group: ReferenceColumn({ label: 'Assigned Group', referenceTable: 'sys_user_group', mandatory: true }),
        exception_description: StringColumn({ label: 'Exception Description', maxLength: 4000, mandatory: true }),
        execution_status: ChoiceColumn({
            label: 'Execution Status',
            choices: {
                completed: { label: 'Completed' },
                in_progress: { label: 'In Progress' },
                failed: { label: 'Failed' },
                pending: { label: 'Pending' },
                cancelled: { label: 'Cancelled' },
            },
            mandatory: true,
            default: 'pending',
        }),
        joiner: ReferenceColumn({ label: 'Joiner', referenceTable: 'x_snc_hireflow36_0_joiner', mandatory: true }),
        onboarding_task: ReferenceColumn({ label: 'Onboarding Task', referenceTable: 'x_snc_hireflow36_0_onboarding_task' }),
        playbook: ReferenceColumn({ label: 'Playbook', referenceTable: 'x_snc_hireflow36_0_recovery_playbook', mandatory: true }),
        proposed_action: StringColumn({ label: 'Proposed Action', maxLength: 4000, mandatory: true }),
        resolution_date: DateTimeColumn({ label: 'Resolution Date' }),
        spare_device_available: ChoiceColumn({
            label: 'Spare Device Available',
            choices: {
                unknown: { label: 'Unknown' },
                yes: { label: 'Yes' },
                no: { label: 'No' },
            },
        }),
    },
})
