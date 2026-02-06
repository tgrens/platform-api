import { Table } from '@servicenow/sdk/core'

export const x_984628_platform_attachment_log = Table({
    actions: ['read', 'update', 'create'],
    allowClientScripts: true,
    allowNewFields: true,
    allowUiActions: true,
    allowWebServiceAccess: true,
    label: 'Attachment Log',
    name: 'x_984628_platform_attachment_log',
    schema: {},
})
