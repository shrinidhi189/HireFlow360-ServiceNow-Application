import {
    Table,
    ChoiceColumn,
    DateTimeColumn,
    IntegerColumn,
    ReferenceColumn,
    StringColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_integration_transaction_log = Table({
    name: 'x_snc_hireflow36_0_integration_transaction_log',
    label: 'HireFlow Integration Transaction Log',
    audit: false,
    autoNumber: { prefix: 'TXN', number: 1000, numberOfDigits: 6 },
    schema: {
        attempt_count: IntegerColumn({ label: 'Attempt Count', mandatory: true, default: 0 }),
        error_message: StringColumn({ label: 'Error Message', maxLength: 4000 }),
        external_reference: StringColumn({ label: 'External Reference', maxLength: 150 }),
        integration_name: ChoiceColumn({
            label: 'Integration Name',
            choices: {
                it_asset: { label: 'IT Asset' },
                facilities: { label: 'Facilities' },
                identity_access: { label: 'Identity & Access' },
                ats: { label: 'ATS' },
                payroll_erp: { label: 'Payroll/ERP' },
                lms: { label: 'LMS / Training' },
                rms: { label: 'Resource Management' },
                bgv: { label: 'BGV' },
                e_signature: { label: 'E-Signature' },
            },
            mandatory: true,
        }),
        joiner: ReferenceColumn({ label: 'Joiner', referenceTable: 'x_snc_hireflow36_0_joiner' }),
        next_retry_date: DateTimeColumn({ label: 'Next Retry Date' }),
        request_date: DateTimeColumn({ label: 'Request Date', mandatory: true }),
        response_date: DateTimeColumn({ label: 'Response Date' }),
        status: ChoiceColumn({
            label: 'Status',
            choices: {
                success: { label: 'Success' },
                failed: { label: 'Failed' },
                retry: { label: 'Retry' },
                in_progress: { label: 'In Progress' },
                pending: { label: 'Pending' },
            },
            mandatory: true,
            default: 'pending',
        }),
        transaction_id: StringColumn({
            label: 'Transaction ID',
            maxLength: 60,
            readOnly: true,
            unique: true,
            default: 'javascript:global.getNextObjNumberPadded();',
        }),
        transaction_type: ChoiceColumn({
            label: 'Transaction Type',
            choices: {
                callback: { label: 'Callback' },
                response: { label: 'Response' },
                request: { label: 'Request' },
            },
            mandatory: true,
        }),
    },
})
