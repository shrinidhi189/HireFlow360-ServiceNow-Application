import {
    Table,
    BooleanColumn,
    ChoiceColumn,
    DateTimeColumn,
    IntegerColumn,
    ReferenceColumn,
    StringColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_bgv_document = Table({
    name: 'x_snc_hireflow36_0_bgv_document',
    label: 'HireFlow BGV Document',
    audit: true,
    schema: {
        bgv_case: ReferenceColumn({ label: 'BGV Case', referenceTable: 'x_snc_hireflow36_0_verification_status' }),
        check_type: StringColumn({ label: 'Check Type', maxLength: 40 }),
        document_type: StringColumn({ label: 'Document Type', maxLength: 100, mandatory: true, display: true }),
        instructions: StringColumn({ label: 'Instructions', maxLength: 1000 }),
        joiner: ReferenceColumn({ label: 'Joiner', referenceTable: 'x_snc_hireflow36_0_joiner', mandatory: true }),
        rejection_reason: StringColumn({ label: 'Rejection Reason', maxLength: 1000 }),
        required: BooleanColumn({ label: 'Required', default: true }),
        resubmission_count: IntegerColumn({ label: 'Resubmission Count', default: 0 }),
        reviewed_at: DateTimeColumn({ label: 'Reviewed At' }),
        reviewed_by: ReferenceColumn({ label: 'Reviewed By', referenceTable: 'sys_user' }),
        reviewer_comments: StringColumn({ label: 'Reviewer Comments', maxLength: 1000 }),
        status: ChoiceColumn({
            label: 'Status',
            choices: {
                required: { label: 'Required' },
                submitted: { label: 'Submitted' },
                under_review: { label: 'Under Review' },
                verified: { label: 'Verified' },
                rejected: { label: 'Rejected' },
                resubmission_requested: { label: 'Resubmission Requested' },
            },
            mandatory: true,
            default: 'required',
        }),
        submitted_at: DateTimeColumn({ label: 'Submitted At' }),
        submitted_by: ReferenceColumn({ label: 'Submitted By', referenceTable: 'sys_user' }),
    },
})
