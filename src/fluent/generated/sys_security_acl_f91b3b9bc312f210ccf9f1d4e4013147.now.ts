import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['f91b3b9bc312f210ccf9f1d4e4013147'],
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'write',
    roles: ['admin'],
    table: 'x_984628_platform_api_log',
})
