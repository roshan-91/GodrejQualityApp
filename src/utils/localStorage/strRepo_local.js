import Enums from '../../constants/Enums';
import * as DateHelper from '../datetime.utils';
import {openDatabase} from 'react-native-sqlite-storage';
var database = openDatabase('primary_v29.db');
export function saveStruRepo_Master(data) {
  let currentDate = DateHelper.GetCurrentDate();

  let sqlQuery = ` INSERT INTO Structural_Master (SubmitLat, SubmitLong, UserWithinFence , Address,Distance,  TowerInchargeId, TowerInchargeName, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
                  FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
                  ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate) 
                  VALUES (?,?,?,?,?,  ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', '-1', '0', '${Enums.STRUCTURAL_REPO_ENTRY_TYPE.OFFLINE_ENTRY}', '${currentDate}') `;
  if (data.Id > 0) {
    sqlQuery = `UPDATE Structural_Master SET SubmitLat = ?, SubmitLong = ?, UserWithinFence  = ?, Address=?,Distance = ?,  TowerInchargeId=?, TowerInchargeName=?, ProjectID=?, ProjectName=?, PhaseId=?, PhaseName=?, TowerId=?, TowerName=?, 
                  FloorId=?, FloorName=?, FlatId=?, FlatNo=?, MasterLocationId=?, MasterLocation=?, ContractorId=?, ContractorName=?, 
                  ActivityId=?, ActivityName=?, RejectionSolved=1, EntryDate='${currentDate}' WHERE Id=${data.Id}`;
  }
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          data.SubmitLat,
          data.SubmitLong,
          data.UserWithinFence,
          data.Address,
          data.Distance,
          data.TowerInchargeId,
          data.TowerInchargeName,
          data.ProjectID,
          data.ProjectName,
          data.PhaseId,
          data.PhaseName,
          data.TowerId,
          data.TowerName,
          data.FloorId,
          data.FloorName,
          data.FlatId,
          data.FlatNo,
          '0', // data.MasterLocationId,
          data.MasterLocation,
          data.ContractorId,
          data.ContractorName,
          data.ActivityId,
          data.ActivityName,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          console.log('Error at master ', error);
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveStruRepo_Child(data, masterId, clearImages = false) {
  if (clearImages) {
    data.ImagePath1 = '';
    data.ImagePath2 = '';
    data.ImagePath3 = '';
  }

  let sqlQuery = ` INSERT INTO Structural_Child (OnlineCheklistId , MasterId, ActivityId, GroupId, GroupName, ItemId, ItemName, Answer, Remarks,
              ImagePath1, ImagePath2, ImagePath3, PMCDescription) VALUES (?,?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) `;
  if (data.Id > 0) {
    sqlQuery = `UPDATE Structural_Child SET OnlineCheklistId=?, MasterId=?, ActivityId=?, GroupId=?, GroupName=?, ItemId=?, ItemName=?, 
              Answer=?, Remarks=?, ImagePath1=?, ImagePath2=?, ImagePath3=?, PMCDescription=? WHERE Id=${data.Id}`;
  }

  console.log('========data===========', data);

  promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          data.OnlineCheklistId,
          masterId,
          data.ActivityId,
          data.GroupId,
          data.GroupName,
          data.ItemId,
          data.ItemName,
          data.Answer,
          data.Remarks,
          data.ImagePath1,
          data.ImagePath2,
          data.ImagePath3,
          data.PMCDescription,
        ],
        (_, result) => {
          console.log('result=====', result);
          resolve(result);
        },
        (_, error) => {
          console.log('Error at child ', error);
          reject(error);
        },
      );
    });
  });

  return promise;
}

export function getStruRepoList(
  filters = '',
  orderBy = 'Id DESC',

  filtersOffline,
) {
  let sqlQuery = ` SELECT * FROM Structural_Master `;
  if (filters.length > 0) {
    sqlQuery += ` WHERE ${filters} `;
  }
  if (orderBy.length > 0) {
    sqlQuery += ` ORDER BY ${orderBy} `;
  }
  console.log(sqlQuery);

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [],
        async (_, result) => {
          const dataList = [];

          for (let i = 0; i < result.rows.length; i++) {
            let data = result.rows.item(i);

            dataList.push({
              Id: data.Id,
              SubmitLat: data.SubmitLat,
              SubmitLong: data.SubmitLong,
              UserWithinFence: data.UserWithinFence,
              Address: data.Address,
              Distance: data.Distance,
              TowerInchargeId: data.TowerInchargeId,
              TowerInchargeName: data.TowerInchargeName,
              ProjectID: data.ProjectID,
              ProjectName: data.ProjectName,
              PhaseId: data.PhaseId,
              PhaseName: data.PhaseName,
              TowerId: data.TowerId,
              TowerName: data.TowerName,
              FloorId: data.FloorId,
              FloorName: data.FloorName,
              FlatId: data.FlatId,
              FlatNo: data.FlatNo,
              MasterLocationId: data.MasterLocationId,
              MasterLocation: data.MasterLocation,
              ContractorId: data.ContractorId,
              ContractorName: data.ContractorName,
              ActivityId: data.ActivityId,
              ActivityName: data.ActivityName,
              RejectionReason: data.RejectionReason,
              IsRejected: data.IsRejected,
              OnlineDataId: data.OnlineDataId,
              RejectionSolved: data.RejectionSolved,
              EntryDate: data.EntryDate,
              ENTRY_TYPE: data.ENTRY_TYPE,
              IsQAApproved: data.IsQAApproved,
              MasterListStatus: data.MasterListStatus,
              CheckListData: [],
            });
          }

          for (let i = 0; i < dataList.length; i++) {
            data = await getStrRepoList_Child(dataList[i].Id);

            dataList[i].CheckListData.push(...data);
          }

          resolve(dataList);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

function getStrRepoList_Child(masterId) {
  let sqlQuery = ` SELECT * FROM Structural_Child WHERE MasterId=${masterId} `;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [],
        (_, result) => {
          let dataList = [];
          for (let i = 0; i < result.rows.length; i++) {
            let data = result.rows.item(i);

            dataList.push({
              Id: data.Id,
              OnlineCheklistId: data.OnlineCheklistId,
              MasterId: data.MasterId,
              ActivityId: data.ActivityId,
              GroupId: data.GroupId,
              GroupName: data.GroupName,
              ItemId: data.ItemId,
              ItemName: data.ItemName,
              Answer: data.Answer,
              Remarks: data.Remarks,
              PMCDescription: data.PMCDescription,
              ImagePath1: data.ImagePath1,
              ImagePath2: data.ImagePath2,
              ImagePath3: data.ImagePath3,
            });
          }
          resolve(dataList);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function deleteStruRepo(Id) {
  let sqlQuery = `DELETE FROM Structural_Master WHERE Id=${Id}`;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });
}

export async function saveOnlineStruRepoForGPL(data, entryType) {
  const previousData = await getStruRepoList(
    `OnlineDataId = ${data.OnlineId} `,
  );

  if (previousData.length > 0) {
    console.log(`Duplicate ${data.OnlineId} `);

    return new Promise((resolve, reject) => {
      resolve(true);
    });
  }
  let sqlQuery = ` INSERT INTO Structural_Master (TowerInchargeId, TowerInchargeName, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
          FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
          ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate) 
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', -1, '${data.OnlineId}', '${entryType}', '${data.EntryDate}' ) `;
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          data.TowerInchargeId,
          data.TowerInchargeName,
          data.ProjectID,
          data.ProjectName,
          data.PhaseId,
          data.PhaseName,
          data.TowerId,
          data.TowerName,
          data.FloorId,
          data.FloorName,
          data.FlatId,
          data.FlatNo,
          '0', // data.MasterLocationId,
          data.MasterLocation,
          data.ContractorId,
          data.ContractorName,
          data.ActivityId,
          data.ActivityName,
        ],
        async (_, result) => {
          let masterId = result.insertId;
          for (
            let i = 0;
            i < data.CheckListData.length
              ? data.CheckListData.length
              : data.structuralReportChecklist.length;
            i++
          ) {
            let singleData = data.CheckListData[i];

            let wirChildData = {
              OnlineCheklistId: singleData.responseId,
              ActivityId: data.ActivityId,
              GroupId: singleData.groupId,
              GroupName: singleData.groupName,
              ItemId: singleData.checklistId,
              ItemName: singleData.checklistName,
              Answer: singleData.answer == null ? 'NA' : singleData.answer,
              Remarks:
                singleData.consultantDescription == null
                  ? ''
                  : singleData.consultantDescription,
              PMCDescription:
                singleData.gplDescription == null
                  ? ''
                  : singleData.gplDescription,
              ImagePath1: singleData.attachmentFile1Path,
              ImagePath2: singleData.attachmentFile2Path,
              ImagePath3: singleData.attachmentFile3Path,
            };
            if (wirChildData.Answer === 1 || wirChildData.Answer === true) {
              wirChildData.Answer = 'PASS';
            }
            if (wirChildData.Answer === 0 || wirChildData.Answer === false) {
              wirChildData.Answer = 'FAIL';
            }

            await saveStruRepo_Child(wirChildData, masterId, true);
          }
          resolve(result);
        },
        (_, error) => {
          console.log('Errorr', error);
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function updateMasterListStatus(formValues, listStatus, data) {
  let sqlQuery = `UPDATE Structural_Master SET MasterListStatus = ? WHERE Id= ?`;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [listStatus, formValues.Id],
        async (_, result) => {
          for (let i = 0; i < data.length; i++) {
            let masterId = formValues.Id;
            let singleData = data[i];

            let wirChildData = {
              Id: singleData.Id,
              OnlineCheklistId: singleData.OnlineCheklistId,
              ActivityId: singleData.ActivityId,
              GroupId: singleData.GroupId,
              GroupName: singleData.GroupName,
              ItemId: singleData.ItemId,
              ItemName: singleData.ItemName,
              Answer: singleData.Answer == null ? 'NA' : singleData.Answer,
              Remarks: singleData.Remarks == null ? '' : singleData.Remarks,
              PMCDescription:
                singleData.PMCDescription == null
                  ? ''
                  : singleData.PMCDescription,
              ImagePath1: singleData.ImagePath1,
              ImagePath2: singleData.ImagePath2,
              ImagePath3: singleData.ImagePath3,
            };
            if (wirChildData.Answer === 1 || wirChildData.Answer === true) {
              wirChildData.Answer = 'PASS';
            }
            if (wirChildData.Answer === 0 || wirChildData.Answer === false) {
              wirChildData.Answer = 'FAIL';
            }

            await saveStruRepo_Child(wirChildData, masterId);
          }
          resolve(result);
        },
        (_, error) => {
          console.log(error);
          reject(error);
        },
      );
    });
  });
}

export function updateStruRepoApproveStatus(formValues, isApproved, data) {
  // Determine the status based on the approval flag
  let status = Enums.LIST_STATUS.APPROVED;
  if (isApproved != 1) {
    status = Enums.LIST_STATUS.REJECT;
  }

  // Form the SQL query
  let sqlQuery = `UPDATE Structural_Master SET MasterListStatus = ? WHERE Id = ?`;

  // Create and return a promise
  const promise = new Promise((resolve, reject) => {
    database.transaction(
      tx => {
        tx.executeSql(
          sqlQuery,
          [status, formValues.Id],
          async (_, result) => {
            for (let i = 0; i < data.length; i++) {
              let masterId = formValues.Id;
              let singleData = data[i];

              let wirChildData = {
                Id: singleData.Id,
                OnlineCheklistId: singleData.OnlineCheklistId,
                ActivityId: singleData.ActivityId,
                GroupId: singleData.GroupId,
                GroupName: singleData.GroupName,
                ItemId: singleData.ItemId,
                ItemName: singleData.ItemName,
                Answer: singleData.Answer == null ? 'NA' : singleData.Answer,
                Remarks: singleData.Remarks == null ? '' : singleData.Remarks,
                PMCDescription:
                  singleData.PMCDescription == null
                    ? ''
                    : singleData.PMCDescription,
                ImagePath1: singleData.ImagePath1,
                ImagePath2: singleData.ImagePath2,
                ImagePath3: singleData.ImagePath3,
              };
              if (wirChildData.Answer === 1 || wirChildData.Answer === true) {
                wirChildData.Answer = 'PASS';
              }
              if (wirChildData.Answer === 0 || wirChildData.Answer === false) {
                wirChildData.Answer = 'FAIL';
              }

              await saveStruRepo_Child(wirChildData, masterId);
            }
            resolve(result);
          },
          (_, error) => {
            console.error('SQL execution error:', error);
            reject(error);
          },
        );
      },
      transactionError => {
        console.error('Transaction error:', transactionError);
        reject(transactionError);
      },
    );
  });

  return promise;
}
