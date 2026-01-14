import { ScriptInclude } from '@servicenow/sdk/core'

ScriptInclude({
    $id: Now.ID['2ed93fd7c312f210ccf9f1d4e4013102'],
    name: 'ResponseGenerator',
    script: Now.include('./sys_script_include_2ed93fd7c312f210ccf9f1d4e4013102.js'),
    apiName: 'x_984628_platform.ResponseGenerator',
    clientCallable: false,
    mobileCallable: false,
    sandboxCallable: false,
    active: true,
    protectionPolicy: 'read',
    accessibleFrom: 'public',
})
