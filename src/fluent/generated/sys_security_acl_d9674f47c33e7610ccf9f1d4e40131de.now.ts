import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['d9674f47c33e7610ccf9f1d4e40131de'],
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'write',
    roles: ['admin'],
    table: 'x_984628_platform_attachment_log',
})
