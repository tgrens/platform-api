import { ScriptInclude } from '@servicenow/sdk/core'

ScriptInclude({
    $id: Now.ID['da88470bc33e7610ccf9f1d4e40131e6'],
    name: 'AttachmentHandler',
    script: Now.include('./sys_script_include_da88470bc33e7610ccf9f1d4e40131e6.js'),
    apiName: 'x_984628_platform.AttachmentHandler',
    clientCallable: false,
    mobileCallable: false,
    sandboxCallable: false,
    accessibleFrom: 'public',
    active: true,
    protectionPolicy: 'read',
})
