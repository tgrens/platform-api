import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['11674f47c33e7610ccf9f1d4e40131ba'],
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'read',
    roles: ['admin'],
    table: 'x_984628_platform_attachment_log',
})
