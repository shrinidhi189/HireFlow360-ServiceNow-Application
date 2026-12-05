import {
    Table,
    BooleanColumn,
    ChoiceColumn,
    DateColumn,
    DateTimeColumn,
    DecimalColumn,
    IntegerColumn,
    ReferenceColumn,
    StringColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_fulfilment_baseline = Table({
    name: 'x_snc_hireflow36_0_fulfilment_baseline',
    label: 'HireFlow Fulfilment Baseline',
    audit: false,
    schema: {
        active: BooleanColumn({ label: 'Active', mandatory: true, default: true }),
        average_days: DecimalColumn({ label: 'Average Days', readOnly: true }),
        catalog_item: ReferenceColumn({ label: 'Catalog Item', referenceTable: 'sc_cat_item' }),
        configured_days: DecimalColumn({ label: 'Configured Days' }),
        last_calculated: DateTimeColumn({ label: 'Last Calculated', readOnly: true }),
        location: ReferenceColumn({ label: 'Location', referenceTable: 'cmn_location', mandatory: true }),
        period_end: DateColumn({ label: 'Period End' }),
        period_start: DateColumn({ label: 'Period Start' }),
        sample_count: IntegerColumn({ label: 'Sample Count', mandatory: true, readOnly: true, default: 0 }),
        source: ChoiceColumn({
            label: 'Source',
            choices: {
                configured: { label: 'Configured' },
                calculated: { label: 'Calculated' },
            },
            mandatory: true,
            default: 'configured',
        }),
        task_name: StringColumn({ label: 'Task Name', maxLength: 150, mandatory: true }),
    },
})
