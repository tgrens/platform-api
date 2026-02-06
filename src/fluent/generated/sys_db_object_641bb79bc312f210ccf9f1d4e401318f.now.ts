import {
    DocumentIdColumn,
    GenericColumn,
    IntegerColumn,
    StringColumn,
    Table,
    TableNameColumn,
} from '@servicenow/sdk/core'

export const x_984628_platform_api_log = Table({
    actions: ['read', 'update', 'create'],
    allowClientScripts: true,
    allowNewFields: true,
    allowUiActions: true,
    allowWebServiceAccess: true,
    label: 'API Log',
    name: 'x_984628_platform_api_log',
    schema: {
        http_method: StringColumn({
            label: 'HTTP method',
            maxLength: 32,
            readOnly: true,
        }),
        web_service_definition: StringColumn({
            label: 'API definition',
            maxLength: 32,
            readOnly: true,
            referenceTable: '',
        }),
        http_status_codes: IntegerColumn({
            label: 'HTTP status codes',
            maxLength: 32,
            readOnly: true,
        }),
        name: StringColumn({
            label: [
                {
                    label: 'Name',
                    language: 'en',
                    plural: 'Names',
                },
            ],
            readOnly: true,
        }),
        request: GenericColumn({
            columnType: 'string_full_utf8',
            label: 'Request',
            maxLength: 4000,
            readOnly: true,
        }),
        response: GenericColumn({
            columnType: 'string_full_utf8',
            label: 'Response',
            maxLength: 4000,
            readOnly: true,
        }),
        target_record: DocumentIdColumn({
            label: 'Target record',
            readOnly: false,
            dynamicValueDefinitions: {
                type: 'dependent_field',
                columnName: 'target_table',
            },
        }),
        target_table: TableNameColumn({
            label: 'Target table',
            readOnly: false,
        }),
        target_number: StringColumn({
            label: 'Record',
            readOnly: true,
        }),
    },
    index: [
        {
            name: 'index',
            unique: false,
            element: 'target_record',
        },
    ],
})
