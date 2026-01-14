import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['bd1b3b9bc312f210ccf9f1d4e401313b'],
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'read',
    roles: ['admin'],
    table: 'x_984628_platform_api_log',
})
