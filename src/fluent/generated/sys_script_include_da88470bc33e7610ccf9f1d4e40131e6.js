
class AttachmentHandler  {

	addAttachemnt (logEntry, targetRecord, requestBody) {
		


	}


	_insertAttachemnt(logEntry, targetRecord, attachement) {
		try {
			const record = new GlideRecord('sys_attachment');

			record.initialize();



			record.insert();

		} catch(ex) {

		}		
	}

}