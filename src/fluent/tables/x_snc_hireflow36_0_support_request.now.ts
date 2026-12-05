import {
    Table,
    ChoiceColumn,
    ReferenceColumn,
    StringColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_support_request = Table({
    name: 'x_snc_hireflow36_0_support_request',
    label: 'HireFlow HR Support Request',
    audit: true,
    autoNumber: { prefix: 'SRQ', number: 1000, numberOfDigits: 6 },
    schema: {
        category: ChoiceColumn({
            label: 'Category',
            choices: {
                payroll: { label: 'Payroll' },
                leave: { label: 'Leave' },
                documents: { label: 'Documents' },
                it_access: { label: 'IT and Access' },
                other: { label: 'Other' },
            },
            mandatory: true,
        }),
        description: StringColumn({ label: 'Description', maxLength: 4000, mandatory: true }),
        history: StringColumn({ label: 'History (HR only)', maxLength: 4000 }),
        internal_notes: StringColumn({ label: 'Internal Notes (HR only)', maxLength: 4000 }),
        joiner: ReferenceColumn({ label: 'Joiner', referenceTable: 'x_snc_hireflow36_0_joiner', mandatory: true }),
        number: StringColumn({
            label: 'Request Number',
            maxLength: 40,
            mandatory: true,
            unique: true,
            display: true,
            default: 'javascript:global.getNextObjNumberPadded();',
        }),
        resolution_notes: StringColumn({ label: 'Resolution notes', maxLength: 4000 }),
        state: ChoiceColumn({
            label: 'State',
            choices: {
                open: { label: 'Open' },
                in_progress: { label: 'In Progress' },
                resolved: { label: 'Resolved' },
                closed: { label: 'Closed' },
            },
            mandatory: true,
            default: 'open',
        }),
        subject: StringColumn({ label: 'Subject', maxLength: 160, mandatory: true }),
    },
})
