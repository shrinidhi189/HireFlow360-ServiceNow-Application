import {
    Table,
    BooleanColumn,
    ChoiceColumn,
    ReferenceColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_task_dependency = Table({
    name: 'x_snc_hireflow36_0_task_dependency',
    label: 'HireFlow Task Dependency',
    audit: true,
    schema: {
        active: BooleanColumn({ label: 'Active', mandatory: true, default: true }),
        dependency_level: ChoiceColumn({
            label: 'Dependency Level',
            choices: {
                template: { label: 'Template' },
                instance: { label: 'Instance' },
            },
            mandatory: true,
        }),
        dependency_type: ChoiceColumn({
            label: 'Dependency Type',
            choices: {
                finish_to_start: { label: 'Finish-to-Start' },
            },
            mandatory: true,
            default: 'finish_to_start',
        }),
        depends_on_onboarding_task: ReferenceColumn({ label: 'Depends on Onboarding Task', referenceTable: 'x_snc_hireflow36_0_onboarding_task' }),
        depends_on_template_task: ReferenceColumn({ label: 'Depends on Template Task', referenceTable: 'x_snc_hireflow36_0_template_task' }),
        onboarding_task: ReferenceColumn({ label: 'Onboarding Task', referenceTable: 'x_snc_hireflow36_0_onboarding_task' }),
        template_task: ReferenceColumn({ label: 'Template Task', referenceTable: 'x_snc_hireflow36_0_template_task' }),
    },
})
