class GlideImporter {

    createImportSet(tableName) {
        const importSet = new GlideRecord('sys_import_set');

        importSet.short_description = 'Import set from scripted rest api';
        importSet.table_name = tableName;

        const importSetId = importSet.insert();

        return {
            'instance': importSet,
            'instanceId': importSetId
        };
    }

    populateData(tableName, importSetId, requestBody) {
        const record = new GlideRecord(tableName);

        record.sys_import_set = importSetId;

        for (const property in requestBody) {

            if (Object.hasOwn(requestBody, property)) {

                const value = requestBody[property];

                record[property] = value;

                gs.debug('[GlideImporter][populateData] property ==> ' + property + '=' + value);
            }
        }

        record.insert();
    }

    transform(importSet) {

        const transformer = new GlideImportSetTransformer();

        transformer.transformAllMaps(importSet.instance);

        return this._fetchRowError(importSet.instanceId);
    }

    _fetchRowError(importSetId) {
        const LIMIT = 1;

        const rowError = {
            error: false,
            record: '',
            error_code: '',
            message: '',
            run_history: '',
            target_table: ''
        };

        let query = '';

        query = query.concat('run_history.set.sys_id=', importSetId);

        const record = new GlideRecord('sys_import_set_row_error');

        record.addEncodedQuery(query);
        record.setLimit(LIMIT);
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
        const LIMIT = 1;
        const targetRecord = {};

        let query = '';

        query = query.concat('sys_import_set=', importSetId);

        var record = new GlideRecord(tableName);

        record.addEncodedQuery(query);
        record.setLimit(LIMIT);
        record.query();

        if (record.next()) {

			const recordSysId = record.getValue('sys_target_sys_id');
			const recordTable = record.getValue('sys_target_table');
			const target = this._getRecord(recordSysId, recordTable);

			targetRecord.record = record;
            targetRecord.targetNumber = target.getValue('number');
            targetRecord.targetRecord = recordSysId;
            targetRecord.targetTable = recordTable;
        }

        return targetRecord;
    }

    _getRecord(targetRecord, targetTable) {
        let record = null;
        const gr = new GlideRecord(targetTable);

        if (gr.get(targetRecord)) {
                record = gr;
            }

            return record;
        }

    }