import { ScriptInclude } from '@servicenow/sdk/core'

ScriptInclude({
    $id: Now.ID['7ac580e3c392f210ccf9f1d4e4013176'],
    name: 'LoggingHandler',
    script: Now.include('./sys_script_include_7ac580e3c392f210ccf9f1d4e4013176.js'),
    apiName: 'x_984628_platform.LoggingHandler',
    clientCallable: false,
    mobileCallable: false,
    sandboxCallable: false,
    accessibleFrom: 'public',
    active: true,
    protectionPolicy: 'read',
})
