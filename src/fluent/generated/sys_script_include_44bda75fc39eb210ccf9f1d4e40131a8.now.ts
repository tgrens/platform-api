import { ScriptInclude } from '@servicenow/sdk/core'

ScriptInclude({
    $id: Now.ID['44bda75fc39eb210ccf9f1d4e40131a8'],
    name: 'SchemaValidatorFactory',
    script: Now.include('./sys_script_include_44bda75fc39eb210ccf9f1d4e40131a8.js'),
    description: `Tiny Validator (for v4 JSON Schema)&#13;
&#13;
https://www.npmjs.com/package/tv4?activeTab=readme`,
    apiName: 'x_984628_platform.SchemaValidatorFactory',
    clientCallable: false,
    mobileCallable: false,
    sandboxCallable: false,
    active: true,
    protectionPolicy: 'read',
    accessibleFrom: 'public',
})
