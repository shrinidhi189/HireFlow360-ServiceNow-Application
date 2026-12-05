import {
    Table,
    BooleanColumn,
    ChoiceColumn,
    DateTimeColumn,
    IntegerColumn,
    ReferenceColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_nudge_log = Table({
    name: 'x_snc_hireflow36_0_nudge_log',
    label: 'HireFlow Nudge Log',
    audit: false,
    schema: {
        channel: ChoiceColumn({
            label: 'Channel',
            choices: {
                notification: { label: 'Notification' },
                email: { label: 'Email' },
                sms: { label: 'SMS' },
            },
            mandatory: true,
            default: 'email',
        }),
        delivery_status: ChoiceColumn({
            label: 'Delivery Status',
            choices: {
                sent: { label: 'Sent' },
                delivered: { label: 'Delivered' },
                failed: { label: 'Failed' },
            },
            mandatory: true,
            default: 'sent',
        }),
        hand_off_to_hr: BooleanColumn({ label: 'Hand Off to HR', mandatory: true, default: false }),
        joiner: ReferenceColumn({ label: 'Joiner', referenceTable: 'x_snc_hireflow36_0_joiner', mandatory: true }),
        nudge_number: IntegerColumn({ label: 'Nudge Number' }),
        nudge_type: ChoiceColumn({
            label: 'Nudge Type',
            choices: {
                final_reminder: { label: 'Final Reminder' },
                hr_handoff: { label: 'HR Handoff' },
                second_reminder: { label: 'Second Reminder' },
                first_reminder: { label: 'First Reminder' },
            },
            mandatory: true,
        }),
        onboarding_task: ReferenceColumn({ label: 'Onboarding Task', referenceTable: 'x_snc_hireflow36_0_onboarding_task', mandatory: true }),
        recipient: ReferenceColumn({ label: 'Recipient', referenceTable: 'sys_user', mandatory: true }),
        sent_date: DateTimeColumn({ label: 'Sent Date' }),
    },
})
