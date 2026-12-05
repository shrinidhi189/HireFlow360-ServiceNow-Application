import {
    Table,
    BooleanColumn,
    ChoiceColumn,
    EmailColumn,
    StringColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_bgv_vendor = Table({
    name: 'x_snc_hireflow36_0_bgv_vendor',
    label: 'HireFlow BGV Vendor',
    audit: true,
    schema: {
        active: BooleanColumn({ label: 'Active', mandatory: true, default: true }),
        contact_email: EmailColumn({ label: 'Contact Email', mandatory: true }),
        integration_type: ChoiceColumn({
            label: 'Integration Type',
            choices: {
                rest_api: { label: 'REST API' },
                mock: { label: 'Mock' },
                manual: { label: 'Manual' },
            },
            mandatory: true,
            default: 'manual',
        }),
        vendor_code: StringColumn({ label: 'Vendor Code', maxLength: 40, mandatory: true, unique: true }),
        vendor_name: StringColumn({ label: 'Vendor Name', maxLength: 150, mandatory: true }),
        vendor_status: ChoiceColumn({
            label: 'Vendor Status',
            choices: {
                inactive: { label: 'Inactive' },
                active: { label: 'Active' },
                suspended: { label: 'Suspended' },
            },
            mandatory: true,
            default: 'active',
        }),
    },
})
