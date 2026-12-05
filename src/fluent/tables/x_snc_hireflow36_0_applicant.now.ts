import {
    Table,
    ChoiceColumn,
    IntegerColumn,
    StringColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_applicant = Table({
    name: 'x_snc_hireflow36_0_applicant',
    label: 'HireFlow Applicant',
    audit: true,
    autoNumber: { prefix: 'APL', number: 1000, numberOfDigits: 6 },
    schema: {
        applicant_id: StringColumn({
            label: 'Applicant ID',
            maxLength: 40,
            readOnly: true,
            unique: true,
            default: 'javascript:global.getNextObjNumberPadded();',
        }),
        applicant_source: ChoiceColumn({
            label: 'Applicant Source',
            choices: {
                referral: { label: 'Employee Referral' },
                company_website: { label: 'Company Website' },
                other: { label: 'Other' },
                campus: { label: 'Campus Recruitment' },
                job_portal: { label: 'Job Portal' },
            },
            default: 'company_website',
        }),
        current_company: StringColumn({ label: 'Current Company', maxLength: 150 }),
        email: StringColumn({ label: 'Email Address', maxLength: 150, mandatory: true }),
        full_name: StringColumn({ label: 'Full Name', maxLength: 150, mandatory: true, display: true }),
        highest_qualification: ChoiceColumn({
            label: 'Highest Qualification',
            choices: {
                other: { label: 'Other' },
                doctorate: { label: 'Doctorate' },
                diploma: { label: 'Diploma' },
                masters: { label: "Master's Degree" },
                bachelors: { label: 'UG' },
            },
        }),
        phone: StringColumn({ label: 'Phone Number', maxLength: 30 }),
        portfolio_url: StringColumn({ label: 'Portfolio or LinkedIn URL', maxLength: 500 }),
        skills: StringColumn({ label: 'Skills', maxLength: 2000 }),
        total_experience: IntegerColumn({ label: 'Total Experience (Years)', default: 0 }),
    },
})
