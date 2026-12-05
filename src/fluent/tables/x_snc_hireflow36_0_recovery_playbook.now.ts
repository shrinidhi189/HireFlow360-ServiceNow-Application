import {
    Table,
    BooleanColumn,
    ChoiceColumn,
    IntegerColumn,
    ReferenceColumn,
    StringColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_recovery_playbook = Table({
    name: 'x_snc_hireflow36_0_recovery_playbook',
    label: 'HireFlow Recovery Playbook',
    audit: true,
    schema: {
        active: BooleanColumn({ label: 'Active', mandatory: true, default: true }),
        approval_group: ReferenceColumn({ label: 'Approval Group', referenceTable: 'sys_user_group' }),
        approval_required: BooleanColumn({ label: 'Approval Required', mandatory: true, default: false }),
        exception_type: ChoiceColumn({
            label: 'Exception Type',
            choices: {
                plan_change: { label: 'Plan Change' },
                integration_failure: { label: 'Integration Failure' },
                bgv_issue: { label: 'BGV Issue' },
                offer_withdrawn: { label: 'Offer Withdrawn / No-show / Revoked' },
                access_delay: { label: 'Access Delay' },
                device_delay: { label: 'Device Delay' },
            },
            mandatory: true,
        }),
        option_order: IntegerColumn({ label: 'Option Order', mandatory: true, default: 1 }),
        playbook_name: StringColumn({ label: 'Playbook Name', maxLength: 150, mandatory: true }),
        priority: ChoiceColumn({
            label: 'Priority',
            choices: {
                low: { label: 'Low' },
                medium: { label: 'Medium' },
                high: { label: 'High' },
                critical: { label: 'Critical' },
            },
            mandatory: true,
            default: 'medium',
        }),
        recommended_action: StringColumn({ label: 'Recommended Action', maxLength: 4000, mandatory: true }),
        responsible_group: ReferenceColumn({ label: 'Responsible Group', referenceTable: 'sys_user_group', mandatory: true }),
    },
})
