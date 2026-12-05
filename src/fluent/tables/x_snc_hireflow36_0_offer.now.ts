import {
    Table,
    ChoiceColumn,
    DateColumn,
    ReferenceColumn,
    StringColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_offer = Table({
    name: 'x_snc_hireflow36_0_offer',
    label: 'HireFlow Offer',
    audit: true,
    autoNumber: { prefix: 'OFR', number: 1000, numberOfDigits: 6 },
    schema: {
        applicant: ReferenceColumn({ label: 'Applicant', referenceTable: 'x_snc_hireflow36_0_applicant', mandatory: true }),
        handoff_error: StringColumn({ label: 'Handoff Error Details', maxLength: 2000 }),
        handoff_status: ChoiceColumn({
            label: 'Onboarding Handoff Status',
            choices: {
                failed: { label: 'Failed' },
                completed: { label: 'Completed' },
                pending: { label: 'Pending' },
                not_started: { label: 'Not Started' },
            },
            mandatory: true,
            default: 'not_started',
        }),
        job_application: ReferenceColumn({ label: 'Job Application', referenceTable: 'x_snc_hireflow36_0_job_application', mandatory: true }),
        joiner: ReferenceColumn({ label: 'Created Joiner', referenceTable: 'x_snc_hireflow36_0_joiner' }),
        joining_date: DateColumn({ label: 'Proposed Joining Date', mandatory: true }),
        offer_date: DateColumn({ label: 'Offer Date' }),
        offer_document_reference: StringColumn({ label: 'Offer Document Reference', maxLength: 100 }),
        offer_id: StringColumn({
            label: 'Offer ID',
            maxLength: 40,
            readOnly: true,
            unique: true,
            default: 'javascript:global.getNextObjNumberPadded();',
        }),
        offer_status: ChoiceColumn({
            label: 'Offer Status',
            choices: {
                draft: { label: 'Draft' },
                expired: { label: 'Expired' },
                released: { label: 'Released' },
                declined: { label: 'Declined' },
                pending_approval: { label: 'Pending Approval' },
                withdrawn: { label: 'Withdrawn' },
                approved: { label: 'Approved' },
                accepted: { label: 'Accepted' },
            },
            mandatory: true,
            default: 'draft',
        }),
        response_deadline: DateColumn({ label: 'Offer Response Deadline' }),
    },
})
