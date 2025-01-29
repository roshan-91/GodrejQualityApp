import {useEffect, useState} from 'react';
import * as SqliteHelper from '../../../../utils/localStorage/sqlite.utils';
import * as AuditServices from '../../../../services/AuditUpload.service';
import {useSelector} from 'react-redux';

export default useDraftChecklist = () => {
  const SessionData = useSelector(state => state.Session);
  const [checklist, setCheckList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [btnIsLoading, setBtnIsLoading] = useState(false);

  const handleUpload = async () => {
    setBtnIsLoading(true);
    try {
      for (let i = 0; i < checklist.length; i++) {
        const res = await AuditServices.UploadAuditDetails_single_child(
          checklist[i],
          'insert',
          SessionData.UserId,
        );
        console.log(res);
        if (res.success) {
          await SqliteHelper.deleteAuditChild(checklist[i].Id);
          getAuditCheckListFromDatabase();
        }
      }
      console.log('All uploads completed successfully!');
    } catch (error) {
      console.error('Error during upload:', error);
    }
    setBtnIsLoading(false);
  };

  const getAuditCheckListFromDatabase = async () => {
    setIsLoading(true);
    let filters = `Status = 0`;
    const temp = await SqliteHelper.getAuditChecklist_child_all(filters);
    setCheckList(temp);
    setIsLoading(false);
  };

  useEffect(() => {
    getAuditCheckListFromDatabase();
  }, []);
  return [checklist, isLoading, handleUpload, btnIsLoading];
};
