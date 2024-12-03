import {useEffect, useState} from 'react';
import * as SqliteHelper from '../../../../utils/sqlite.utils';

export default useDraftChecklist = () => {
  const [checklist, setCheckList] = useState([]);
  const getAuditCheckListFromDatabase = async () => {
    let filters = `Status = 1`;
    const temp = await SqliteHelper.getAuditChecklist_child_all(filters);
    setCheckList(temp);
  };

  useEffect(() => {
    getAuditCheckListFromDatabase();
  }, []);
  return [checklist];
};
