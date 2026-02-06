class LoggingHandler {

    writeLog(apiDefinition, name, httpMethod, request) {
        const record = new GlideRecord('x_984628_platform_api_log');

        record.initialize();

        record.setValue('web_service_definition', apiDefinition);
        record.setValue('name', name);
        record.setValue('http_method', httpMethod);
        record.setValue('request', JSON.stringify(request));

        return record.insert();
    }

    updateLog(logEntry, httpStatusCode, targetRecord, response) {

        targetRecord = targetRecord || {
            'targetNumber': '',
            'targetRecord': '',
            'targetTable': ''
        };

        const record = new GlideRecord('x_984628_platform_api_log');

        gs.debug('[LoggingHandler][updateLog] logEntry ==> ' + logEntry);
        gs.debug('[LoggingHandler][updateLog] httpStatusCode ==> ' + httpStatusCode);
        gs.debug('[LoggingHandler][updateLog] targetNumber ==> ' + targetRecord.targetNumber);
        gs.debug('[LoggingHandler][updateLog] targetRecord ==> ' + targetRecord.targetRecord);
        gs.debug('[LoggingHandler][updateLog] targetTable ==> ' + targetRecord.targetTable);
        gs.debug('[LoggingHandler][updateLog] importSet ==> ' + JSON.stringify(response));

        if (record.get('sys_id', logEntry)) {

            record.setValue('http_status_codes', httpStatusCode);
            record.setValue('target_number', targetRecord.targetNumber);
            record.setValue('target_record', targetRecord.targetRecord);
            record.setValue('target_table', targetRecord.targetTable);
            record.setValue('response', JSON.stringify(response));

            record.update();
        }
    }

}