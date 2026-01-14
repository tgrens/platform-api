import { ScriptInclude } from '@servicenow/sdk/core'

ScriptInclude({
    $id: Now.ID['e66b106fc316f210ccf9f1d4e401313d'],
    name: 'GlideImporter',
    script: Now.include('./sys_script_include_e66b106fc316f210ccf9f1d4e401313d.js'),
    apiName: 'x_984628_platform.GlideImporter',
    clientCallable: false,
    mobileCallable: false,
    sandboxCallable: false,
    accessibleFrom: 'public',
    active: true,
    protectionPolicy: 'read',
})
