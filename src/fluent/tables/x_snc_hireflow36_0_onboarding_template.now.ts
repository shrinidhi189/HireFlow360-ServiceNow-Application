import {
    Table,
    BooleanColumn,
    ChoiceColumn,
    DateColumn,
    IntegerColumn,
    ReferenceColumn,
    StringColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_onboarding_template = Table({
    name: 'x_snc_hireflow36_0_onboarding_template',
    label: 'HireFlow Onboarding Template',
    audit: true,
    autoNumber: { prefix: 'TPL', number: 1000, numberOfDigits: 6 },
    schema: {
        active: BooleanColumn({ label: 'Active', mandatory: true, default: true }),
        approval_status: ChoiceColumn({
            label: 'Approval Status',
            choices: {
                pending: { label: 'Pending' },
                approved: { label: 'Approved' },
                rejected: { label: 'Rejected' },
                draft: { label: 'Draft' },
            },
            mandatory: true,
            default: 'draft',
        }),
        department: ReferenceColumn({ label: 'Department', referenceTable: 'cmn_department', mandatory: true }),
        effective_from: DateColumn({ label: 'Effective From', mandatory: true }),
        effective_to: DateColumn({ label: 'Effective To' }),
        job_role: ChoiceColumn({
            label: 'Job Role',
            choices: {
                devops_engineer: { label: 'DevOps Engineer' },
                data_analyst: { label: 'Data Analyst' },
                hr_executive: { label: 'HR Executive' },
                support_engineer: { label: 'Support Engineer' },
                business_analyst: { label: 'Business Analyst' },
                qa_engineer: { label: 'QA Engineer' },
                project_manager: { label: 'Project Manager' },
                other: { label: 'Other' },
                senior_software_engineer: { label: 'Senior Software Engineer' },
                software_engineer: { label: 'Software Engineer' },
            },
            mandatory: true,
        }),
        location: ReferenceColumn({ label: 'Location', referenceTable: 'cmn_location', mandatory: true }),
        template_id: StringColumn({
            label: 'Template ID',
            maxLength: 40,
            readOnly: true,
            unique: true,
            default: 'javascript:global.getNextObjNumberPadded();',
        }),
        template_name: StringColumn({ label: 'Template Name', maxLength: 150, mandatory: true, display: true }),
        version: IntegerColumn({ label: 'Version', mandatory: true, default: 1 }),
    },
})
