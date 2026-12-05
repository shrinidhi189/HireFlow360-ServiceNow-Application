import {
    Table,
    DateColumn,
    DateTimeColumn,
    IntegerColumn,
    ReferenceColumn,
    StringColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_forecast_flag = Table({
    name: 'x_snc_hireflow36_0_forecast_flag',
    label: 'HireFlow Forecast Flag',
    audit: false,
    schema: {
        blocker: StringColumn({ label: 'Earliest Blocker', maxLength: 200 }),
        delay_days: IntegerColumn({ label: 'Delay Days' }),
        flagged_on: DateTimeColumn({ label: 'Flagged On' }),
        joiner: ReferenceColumn({ label: 'Joiner', referenceTable: 'x_snc_hireflow36_0_joiner', mandatory: true }),
        lead_days: IntegerColumn({ label: 'Lead Days' }),
        projected_ready_date: DateColumn({ label: 'Projected Ready Date' }),
        status: StringColumn({ label: 'Status', maxLength: 20, mandatory: true, default: 'active' }),
    },
})
