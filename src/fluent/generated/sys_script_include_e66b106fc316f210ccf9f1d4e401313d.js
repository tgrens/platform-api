class GlideImporter {

    createImportSet(tableName) {
        let importSet = new GlideRecord('sys_import_set');
        importSet.short_description = 'Import set from scripted rest api';
        importSet.table_name = tableName;

        let importSetId = importSet.insert();

        return {
            'instance': importSet,
            'instanceId': importSetId
        };
    }

    populateData(tableName, importSetId, requestBody) {
        var record = new GlideRecord(tableName);
        record.sys_import_set = importSetId;

        for (let property in requestBody) {
            let value = requestBody[property];
            record[property] = value;

            gs.debug('[GlideImporter][populateData] property ==> ' + property + '=' + value);
        }

        record.insert();
    }

    transform(importSet) {

        var transformer = new GlideImportSetTransformer();
        transformer.transformAllMaps(importSet.instance);

        return this._fetchRowError(importSet.instanceId);
    }

    _fetchRowError(importSetId) {
        var rowError = {
            error: false,
            record: '',
            error_code: '',
            message: '',
            run_history: '',
            target_table: ''
        };

        var query = '';
        query = query.concat('run_history.set.sys_id=', importSetId);

        var record = new GlideRecord('sys_import_set_row_error');
        record.addEncodedQuery(query);
        record.setLimit(1);
        record.query();

        if (record.next()) {
            rowError.error = true;
            rowError.record = record.getUniqueValue();
            rowError.error_code = record.getValue('error_code');
            rowError.message = record.getValue('error_message');
            rowError.run_history = record.getValue('run_history');
        }

        return rowError;
    }

    fetchTargetRecord(importSetId, tableName) {
        var targetRecord = {};

        var query = '';
        query = query.concat('sys_import_set=', importSetId);

        var record = new GlideRecord(tableName);
        record.addEncodedQuery(query);
        record.setLimit(1);
        record.query();

        if (record.next()) {
            targetRecord.sys_id = record.getValue('sys_target_sys_id');
            targetRecord.table = record.getValue('sys_target_table');
        }

        return targetRecord;
    }

}