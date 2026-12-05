import {
    Table,
    ChoiceColumn,
    IntegerColumn,
    ReferenceColumn,
    StringColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_offer_intake = Table({
    name: 'x_snc_hireflow36_0_offer_intake',
    label: 'HireFlow Offer Intake',
    audit: true,
    autoNumber: { prefix: 'INT', number: 1000, numberOfDigits: 6 },
    schema: {
        failed_files: IntegerColumn({ label: 'Failed Files', default: 0 }),
        intake_id: StringColumn({
            label: 'Intake ID',
            maxLength: 40,
            readOnly: true,
            unique: true,
            default: 'javascript:global.getNextObjNumberPadded();',
        }),
        intake_status: ChoiceColumn({
            label: 'Intake Status',
            choices: {
                processing: { label: 'Processing' },
                partial: { label: 'Partially Completed' },
                completed: { label: 'Completed' },
                failed: { label: 'Failed' },
                uploaded: { label: 'Uploaded' },
            },
            mandatory: true,
            default: 'uploaded',
        }),
        processed_files: IntegerColumn({ label: 'Processed Files', default: 0 }),
        processing_mode: ChoiceColumn({
            label: 'Processing Mode',
            choices: {
                batch: { label: 'Batch Upload' },
                single: { label: 'Single Upload' },
            },
            mandatory: true,
        }),
        review_files: IntegerColumn({ label: 'Files Requiring Review', default: 0 }),
        submitted_by: ReferenceColumn({ label: 'Submitted By', referenceTable: 'sys_user' }),
        total_files: IntegerColumn({ label: 'Total Files', default: 0 }),
    },
})
