import {
    Table,
    BooleanColumn,
    ChoiceColumn,
    DateColumn,
    ReferenceColumn,
    StringColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_batch = Table({
    name: 'x_snc_hireflow36_0_batch',
    label: 'HireFlow Batch',
    audit: true,
    autoNumber: { prefix: 'BAT', number: 1000, numberOfDigits: 6 },
    schema: {
        active: BooleanColumn({ label: 'Active', mandatory: true, default: true }),
        batch_id: StringColumn({
            label: 'Batch ID',
            maxLength: 40,
            readOnly: true,
            unique: true,
            default: 'javascript:global.getNextObjNumberPadded();',
        }),
        batch_name: StringColumn({ label: 'Batch Name', maxLength: 100, mandatory: true }),
        coordinator: ReferenceColumn({ label: 'Coordinator', referenceTable: 'sys_user', mandatory: true }),
        end_date: DateColumn({ label: 'End Date', mandatory: true }),
        location: ReferenceColumn({ label: 'Location', referenceTable: 'cmn_location', mandatory: true }),
        start_date: DateColumn({ label: 'Start Date', mandatory: true }),
        status: ChoiceColumn({
            label: 'Status',
            choices: {
                completed: { label: 'Completed' },
                cancelled: { label: 'Cancelled' },
                planned: { label: 'Planned' },
                active: { label: 'Active' },
            },
            mandatory: true,
            default: 'planned',
        }),
    },
})
