import {
    Table,
    ChoiceColumn,
    ReferenceColumn,
    StringColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_offer_intake_item = Table({
    name: 'x_snc_hireflow36_0_offer_intake_item',
    label: 'HireFlow Offer Intake Item',
    audit: true,
    schema: {
        applicant: ReferenceColumn({ label: 'Matched Applicant', referenceTable: 'x_snc_hireflow36_0_applicant' }),
        attachment_id: StringColumn({ label: 'Attachment Sys ID', maxLength: 40 }),
        error_message: StringColumn({ label: 'Processing Error', maxLength: 2000 }),
        extracted_data: StringColumn({ label: 'Extracted Offer Data', maxLength: 4000 }),
        file_name: StringColumn({ label: 'Uploaded File Name', maxLength: 255, mandatory: true }),
        intake: ReferenceColumn({ label: 'Offer Intake Batch', referenceTable: 'x_snc_hireflow36_0_offer_intake', mandatory: true }),
        joiner: ReferenceColumn({ label: 'Generated Joiner', referenceTable: 'x_snc_hireflow36_0_joiner' }),
        offer: ReferenceColumn({ label: 'Generated Offer', referenceTable: 'x_snc_hireflow36_0_offer' }),
        processing_status: ChoiceColumn({
            label: 'Processing Status',
            choices: {
                processing: { label: 'Processing' },
                completed: { label: 'Completed' },
                uploaded: { label: 'Uploaded' },
                extracted: { label: 'Data Extracted' },
                review_required: { label: 'Review Required' },
                failed: { label: 'Failed' },
            },
            mandatory: true,
            default: 'uploaded',
        }),
    },
})
