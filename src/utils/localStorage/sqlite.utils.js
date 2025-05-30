import SqlStatements from '../../constants/SqliteStatements';

import Enums from '../../constants/Enums';
import * as DateHelper from '../datetime.utils';

import {openDatabase} from 'react-native-sqlite-storage';
import * as AsyncStorage from '../../store/LocalStorage';
import {AsyncStorageKeyName} from '../../constants/RouteName';
import * as StrRepoHelper from './strRepo_local';

var database = openDatabase('primary_v29.db');

export function InitializeDatabase() {
  const promise = new Promise((resolve, reject) => {
    database.transaction(transaction => {
      const tables = [
        SqlStatements.Create_Table_Version,
        SqlStatements.Create_Table_Structural_Master,
        SqlStatements.Create_Table_Structural_Child,
        SqlStatements.Create_Table_TestResult,
        SqlStatements.Create_Table_TestRepo,
        SqlStatements.Create_Table_GeoFence,
        SqlStatements.Create_Table_NC,
        SqlStatements.Create_Table_WIR_MASTER,
        SqlStatements.Create_Table_WIR_CHILD,
        SqlStatements.Create_Table_AUDIT_MASTER,
        SqlStatements.Create_Table_AUDIT_MASTER1,
        SqlStatements.Create_Table_AUDIT_CHILD,
        SqlStatements.Create_Table_AUDIT_PLANNER,
        SqlStatements.Create_Table_AUDIT_PLANNER1,
        SqlStatements.Create_Table_SNAGGING_MASTER,
        SqlStatements.Create_Table_SNAGGING_CHILD,
        SqlStatements.Create_Table_PMCHECK_MASTER,
        SqlStatements.Create_Table_PMCHECK_CHILD,
        SqlStatements.Create_Table_CCCHECK_MASTER,
        SqlStatements.Create_Table_CCCHECK_CHILD,
        SqlStatements.Create_Table_PDCHECK_MASTER,
        SqlStatements.Create_Table_PDCHECK_CHILD,
        SqlStatements.Create_Table_RHCHECK_MASTER,
        SqlStatements.Create_Table_RHCHECK_CHILD,
        SqlStatements.Create_Table_ZCEOCHECK_MASTER,
        SqlStatements.Create_Table_ZCEOCHECK_CHILD,
        SqlStatements.Create_Table_OHCHECK_MASTER,
        SqlStatements.Create_Table_OHCHECK_CHILD,
        SqlStatements.Create_Table_CHCHECK_MASTER,
        SqlStatements.Create_Table_CHCHECK_CHILD,
        SqlStatements.Create_Table_PMCHECK_Failed,
        SqlStatements.Create_Table_ARCHITECTQHOUR_MASTER,
        SqlStatements.Create_Table_ARCHITECTQHOUR_CHILD,
      ];

      let successCount = 0;
      tables.forEach((sql, index) => {
        transaction.executeSql(
          sql,
          [],
          (_, result) => {
            successCount++;
            if (successCount === tables.length) resolve(result); // Resolve when all tables are created
          },
          (_, error) => {
            console.error(`Error creating table ${index + 1}:`, error);
            reject(error);
            return true;
          },
        );
      });
    });
  });

  return promise;
}

export async function GetListCount(functionName) {
  switch (functionName) {
    case 'TestRepoRejectedCount':
      return await rejectedTestRepoContractorCount();
    case 'TestRepoPendingInspectionCount':
      return await pendingTestRepoGplCount();
    case 'TestRepoDraftCount':
      return await draftTestRepoCount();

    case 'StrRepoPendingInspectionCount':
      return await StrRepoPendingInspectionCount();
    case 'StrRepoRejectedCount':
      return await StrRepoRejectedCount();
    case 'StrRepoPendingCountConsultant':
      return await StrRepoPendingCountConsultant();

    case 'AuditPlannerCount':
      return await AuditPlannerCount();
    case 'WIRSQHPendingInspectionCount':
      return WIRSQHPendingInspectionCount();

    case 'SnaggingPendingCount':
      return await SnaggingPendingCount();
    case 'SnaggingRejectedCount':
      return await SnaggingRejectedCount();
    case 'SnaggingPendingInspectionCount':
      return await SnaggingPendingInspectionCount();
    case 'NCPendingInspectionCount':
      return await NCPendingInspectionCount();
    case 'NCPendingCount':
      return await NCPendingCount();
    case 'NCPendingQAApproveCount':
      return await NCPendingQAApproveCount();
    case 'NCRejectedCount':
      return await NCRejectedCount();
    case 'PmcheckFailedPendingInspectionCount':
      return await PmcheckFailedPendingInspectionCount();
    case 'PmcheckFailedPendingCount':
      return await PmcheckFailedPendingCount();
    case 'PmcheckFailedRejectedCount':
      return await PmcheckFailedRejectedCount();
    case 'WIRRejectedCount':
      return await WIRRejectedCount();
    case 'WIRPendingInspectionCount':
      return await WIRPendingInspectionCount();
    case 'WIRPendingQAApproveCount':
      return await WIRPendingQAApproveCount();
    case 'AuditPendingCount':
      return await AuditPendingCount();
    case 'AuditRejectedCount':
      return await AuditRejectedCount();
    case 'AuditPendingInspectionCount':
      return await AuditPendingInspectionCount();
    case 'WIRDraftCount':
      return await WIRDraftCount();
    case 'AuditDraftCount':
      return await AuditDraftCount();
    case 'NcDraftCount':
      return await NCDraftCount();

    case 'DesignDraftCount':
      return await DesignDraftCount();
    case 'PMFailDraftCount':
      return await PMFailDraftCount();
    case 'SnagDraftCount':
      return await SnaggingDraftCount();
    case 'GeoFenceDraftCount':
      return await GeoFenceDraftCount();
    case 'TestRepoDraftCount':
      return await TestRepoDraftCount();
    case 'PMCheckDraftCount':
      return await PMDraftCount();
    case 'CHCheckDraftCount':
      return await CHDraftCount();
    case 'OHCheckDraftCount':
      return await OHDraftCount();

    case 'CCCheckDraftCount':
      return await CCDraftCount();
    case 'PDCheckDraftCount':
      return await PDDraftCount();
    case 'RHCheckDraftCount':
      return await RHDraftCount();
    case 'ZCEOCheckDraftCount':
      return await ZCEODraftCount();

    default:
      return 0;
  }
}
//reject contractor test repo
const draftTestRepoCount = async () => {
  let filters = `
  (
    ENTRY_TYPE = '${Enums.TESTREPO_ENTRY_TYPE.OFFLINE_ENTRY}'  
    OR 
    (
      ENTRY_TYPE = '${Enums.TESTREPO_ENTRY_TYPE.REJECTED_CONTRACTOR}' 
      AND Status = ${Enums.LIST_STATUS.COMPLIANCE}
    )
    OR 
    (
      ENTRY_TYPE = '${Enums.TESTREPO_ENTRY_TYPE.DOWNLOADED_PMC}' 
       AND Status  IN  ( ${Enums.LIST_STATUS.APPROVED} , ${Enums.LIST_STATUS.REJECT} )
      
    )           
  )
`;
  let data = await getTestRepoList(filters);
  return data.length;
};

//reject contractor test repo
const rejectedTestRepoContractorCount = async () => {
  let filters = `
  (
    ENTRY_TYPE = '${Enums.TESTREPO_ENTRY_TYPE.REJECTED_CONTRACTOR}'             
    AND NOT Status = ${Enums.LIST_STATUS.COMPLIANCE}
  )
`;
  let data = await getTestRepoList(filters);
  return data.length;
};

//reject contractor test repo
const pendingTestRepoGplCount = async () => {
  let filters = `ENTRY_TYPE = '${Enums.TESTREPO_ENTRY_TYPE.DOWNLOADED_PMC}'  AND Status NOT IN  ( ${Enums.LIST_STATUS.APPROVED} , ${Enums.LIST_STATUS.REJECT} ) `;
  let data = await getTestRepoList(filters);
  return data.length;
};

const StrRepoPendingCountConsultant = async () => {
  let filters = `ENTRY_TYPE = '${Enums.STRUCTURAL_REPO_ENTRY_TYPE.DOWNLOADED_CONSULTANT}'  AND MasterListStatus NOT IN  ( ${Enums.LIST_STATUS.APPROVED} , ${Enums.LIST_STATUS.REJECT} ) `;
  let data = await StrRepoHelper.getStruRepoList(filters);
  return data.length;
};

const StrRepoRejectedCount = async () => {
  let filters = `ENTRY_TYPE = '${Enums.STRUCTURAL_REPO_ENTRY_TYPE.DOWNLOADED_REJECTED_GPL}' AND NOT MasterListStatus = ${Enums.LIST_STATUS.COMPLIANCE}`;
  let data = await StrRepoHelper.getStruRepoList(filters);
  return data.length;
};

const StrRepoPendingInspectionCount = async () => {
  let filters = `
  (
    ENTRY_TYPE = '${Enums.STRUCTURAL_REPO_ENTRY_TYPE.DOWNLOADED_PENDING_GPL}' 
    AND 
    IsRejected NOT IN (0, 1) 
    AND NOT MasterListStatus = ${Enums.LIST_STATUS.COMPLIANCE}
  )
`;
  let data = await StrRepoHelper.getStruRepoList(filters);
  return data.length;
};

async function WIRDraftCount() {
  let filters = `(ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.OFFLINE_ENTRY}' 
  OR 
  (ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND RejectionSolved = 1)
  OR 
   ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.DOWNLOADED_PMC}'    AND IsRejected IN (0, 1))`;
  let data = await getWirList(filters);

  return data.length;
}

async function WIRRejectedCount() {
  let data = await getWirList(
    ` ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND RejectionSolved = -1 `,
  );

  return data.length;
}

async function WIRPendingInspectionCount() {
  let data = await getWirList(
    ` ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.DOWNLOADED_PMC}' AND IsRejected = -1 `,
  );

  return data.length;
}
async function WIRSQHPendingInspectionCount() {
  let data = await getWirList(
    ` ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.DOWNLOADED_SQH}' AND IsRejected = -1 `,
  );

  return data.length;
}

async function WIRPendingQAApproveCount() {
  let data = await getWirList(
    ` ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.QA_APPROVAL_PENDING}' AND IsQAApproved  = -1 `,
  );

  return data.length;
}
async function AuditDraftCount() {
  let data = await getAuditList(
    ` ENTRY_TYPE = '${Enums.AUDIT_ENTRY_TYPE.OFFLINE_ENTRY}' AND ReFixed = -1 `,
  );

  return data.length;
}

async function AuditPendingCount() {
  let data = await getAuditList(
    ` ENTRY_TYPE = '${Enums.AUDIT_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}' AND ReFixed = -1 `,
  );

  return data.length;
}

async function AuditRejectedCount() {
  let data = await getAuditList(
    ` ENTRY_TYPE = '${Enums.AUDIT_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND ReFixed = -1 `,
  );

  return data.length;
}

async function AuditPendingInspectionCount() {
  let data = await getAuditList(
    ` ENTRY_TYPE = '${Enums.AUDIT_ENTRY_TYPE.DOWNLOADED_PMC}' AND IsRejected = -1 `,
  );

  return data.length;
}

async function AuditPlannerCount() {
  let data = await getAuditPlannerList();

  return data.length;
}
async function NCDraftCount() {
  let data = await getNcList(
    `(
      (ENTRY_TYPE = '${Enums.NC_ENTRY_TYPE.DOWNLOADED_PMC}' AND FinalStatus IN (0, 1)) 
      OR 
      (ENTRY_TYPE = '${Enums.NC_ENTRY_TYPE.OFFLINE_ENTRY}' AND FinalStatus IN (-1, 0, 1))
      OR 
      (ENTRY_TYPE = '${Enums.NC_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}' AND  ReFixed = 1)
      OR
      (ENTRY_TYPE = '${Enums.NC_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND ReFixed = 1)
    )`,
  );

  return data.length;
}

async function NCPendingInspectionCount() {
  let data = await getNcList(
    ` ENTRY_TYPE = '${Enums.NC_ENTRY_TYPE.DOWNLOADED_PMC}' AND FinalStatus = -1 `,
  );

  return data.length;
}

async function NCPendingCount() {
  let data = await getNcList(
    ` ENTRY_TYPE = '${Enums.NC_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}' AND RootCause = ''`,
  );

  return data.length;
}

async function NCRejectedCount() {
  let data = await getNcList(
    ` ENTRY_TYPE = '${Enums.NC_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND ReFixed = 0 `,
  );

  return data.length;
}

async function NCPendingQAApproveCount() {
  let data = await getNcList(
    ` ENTRY_TYPE = '${Enums.NC_ENTRY_TYPE.QA_APPROVAL_PENDING}' AND IsQAApproved = -1 `,
  );

  return data.length;
}

async function PmcheckFailedPendingInspectionCount() {
  let data = await getPmcheckFailedList(
    ` ENTRY_TYPE = '${Enums.PMCHECKFAIL_ENTRY_TYPE.DOWNLOADED_PMC}' AND FinalStatus = -1 `,
  );

  return data.length;
}

async function PmcheckFailedPendingCount() {
  let data = await getPmcheckFailedList(
    ` ENTRY_TYPE = '${Enums.PMCHECKFAIL_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}' AND RootCause = ''`,
  );

  return data.length;
}

async function PmcheckFailedRejectedCount() {
  let data = await getPmcheckFailedList(
    ` ENTRY_TYPE = '${Enums.PMCHECKFAIL_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND ReFixed = 0 `,
  );

  return data.length;
}

async function SnaggingDraftCount() {
  let filters = ` (ENTRY_TYPE = '${Enums.SNAGGING_ENTRY_TYPE.OFFLINE_ENTRY}'
  OR (ENTRY_TYPE = '${Enums.SNAGGING_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND ReFixed = 1)
  OR (ENTRY_TYPE = '${Enums.SNAGGING_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}' AND ReFixed = 1)
  OR (ENTRY_TYPE = '${Enums.SNAGGING_ENTRY_TYPE.DOWNLOADED_PMC}' AND IsRejected IN (0, 1)))`;
  let data = await getSnaggingList(filters);

  return data.length;
}

async function SnaggingPendingCount() {
  let data = await getSnaggingList(
    ` ENTRY_TYPE = '${Enums.SNAGGING_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}' AND ReFixed = -1 `,
  );

  return data.length;
}

async function SnaggingRejectedCount() {
  let data = await getSnaggingList(
    ` ENTRY_TYPE = '${Enums.SNAGGING_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND ReFixed = -1 `,
  );

  return data.length;
}

async function SnaggingPendingInspectionCount() {
  let data = await getSnaggingList(
    ` ENTRY_TYPE = '${Enums.SNAGGING_ENTRY_TYPE.DOWNLOADED_PMC}' AND IsRejected = -1 `,
  );

  return data.length;
}

async function PMFailDraftCount() {
  let filters = ` (ENTRY_TYPE = '${Enums.PMCHECKFAIL_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND ReFixed = 1 
        OR 
        ENTRY_TYPE = '${Enums.PMCHECKFAIL_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}' AND ReFixed = 1
        OR
        ENTRY_TYPE = '${Enums.PMCHECKFAIL_ENTRY_TYPE.DOWNLOADED_PMC}' AND FinalStatus IN (0, 1)

      )`;
  let data = await getPmcheckFailedList(filters);

  return data.length;
}

async function DesignDraftCount() {
  let data = await getArchitectQHourList(
    ` ENTRY_TYPE = '${Enums.PMCHECK_ENTRY_TYPE.OFFLINE_ENTRY}' AND ReFixed = -1 `,
  );

  return data.length;
}
async function GeoFenceDraftCount() {
  let data = await getGeoFenceList();

  return data.length;
}

async function TestRepoDraftCount() {
  let data = await getTestRepoList();

  return data.length;
}

async function PMDraftCount() {
  let data = await getPMCheckList(
    ` ENTRY_TYPE = '${Enums.PMCHECK_ENTRY_TYPE.OFFLINE_ENTRY}' AND ReFixed = -1 `,
  );

  return data.length;
}
async function CHDraftCount() {
  let data = await getCHCheckList(
    ` ENTRY_TYPE = '${Enums.PMCHECK_ENTRY_TYPE.OFFLINE_ENTRY}' AND ReFixed = -1 `,
  );

  return data.length;
}
async function OHDraftCount() {
  let data = await getOHCheckList(
    ` ENTRY_TYPE = '${Enums.PMCHECK_ENTRY_TYPE.OFFLINE_ENTRY}' AND ReFixed = -1 `,
  );

  return data.length;
}

async function CCDraftCount() {
  let data = await getCCCheckList(
    ` ENTRY_TYPE = '${Enums.PMCHECK_ENTRY_TYPE.OFFLINE_ENTRY}' AND ReFixed = -1 `,
  );

  return data.length;
}
async function PDDraftCount() {
  let data = await getPDCheckList(
    ` ENTRY_TYPE = '${Enums.PMCHECK_ENTRY_TYPE.OFFLINE_ENTRY}' AND ReFixed = -1 `,
  );

  return data.length;
}
async function RHDraftCount() {
  let data = await getRHCheckList(
    ` ENTRY_TYPE = '${Enums.PMCHECK_ENTRY_TYPE.OFFLINE_ENTRY}' AND ReFixed = -1 `,
  );

  return data.length;
}
async function ZCEODraftCount() {
  let data = await getZCEOCheckList(
    ` ENTRY_TYPE = '${Enums.PMCHECK_ENTRY_TYPE.OFFLINE_ENTRY}' AND ReFixed = -1 `,
  );

  return data.length;
}

// version control table
export function getVersionFromMObileDB() {
  let sqlQuery = ` SELECT * FROM Version `;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [],
        async (_, result) => {
          const dataList = [];
          for (let i = 0; i < result.rows.length; i++) {
            let data = result.rows.item(i);
            dataList.push(data);
          }
          resolve(dataList);
        },
        (_, error) => {
          console.log(error);
          reject(error);
        },
      );
    });
  });

  return promise;
}

export function updateVersionInMobileDB(newVersion) {
  const sqlSelectQuery = `SELECT VersionName FROM Version WHERE Id = 1`;
  const sqlUpdateQuery = `UPDATE Version SET VersionName = ? WHERE Id = 1`;
  const sqlInsertQuery = `INSERT INTO Version (VersionName) VALUES (?)`;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlSelectQuery,
        [],
        (_, result) => {
          if (result.rows.length > 0) {
            const currentVersion = result.rows.item(0).VersionName;

            if (
              currentVersion === undefined ||
              currentVersion === null ||
              currentVersion < newVersion
            ) {
              tx.executeSql(
                sqlUpdateQuery,
                [newVersion],
                (_, updateResult) => {
                  resolve(updateResult);
                },
                (_, updateError) => {
                  reject(updateError);
                },
              );
            } else {
              resolve(result);
            }
          } else {
            tx.executeSql(
              sqlInsertQuery,
              [newVersion],
              (_, insertResult) => {
                resolve(insertResult);
              },
              (_, insertError) => {
                reject(insertError);
              },
            );
          }
        },
        (_, error) => {
          console.log('Failed to retrieve version:', error);
          reject(error);
        },
      );
    });
  });

  return promise;
}

// Test repo
export const saveTestRepo = async testRepo => {
  return new Promise((resolve, reject) => {
    const isUpdate = testRepo.Id > 0;

    const sqlQuery = isUpdate
      ? `UPDATE TestRepo SET ProjectId=?, ProjectName=?, SupplierName=?, MaterialClass=?, Grade=?, Quantity=?, Unit=?, MaterialName=?, MaterialId=?, BrandName=?, BrandApprovedName=?, BrandApprovedId=?, TestTypeName=?, TestTypeId=?, TestName=?, TestValue=?, TestResult=?, ProcurmentName=?, ProcurmentId=?, Contractor=?, WorkOrder=?, Time=?, Date=?, ImagePath1=?, ImagePath2=?, ImagePath3=?, Attachment=?, MultipleImage=?, Camera=?, ENTRY_TYPE=?, Status=? WHERE Id=?`
      : `INSERT INTO TestRepo (ProjectId, ProjectName, SupplierName, MaterialClass, Grade, Quantity, Unit, MaterialName, MaterialId, BrandName, BrandApprovedName, BrandApprovedId, TestTypeName, TestTypeId, TestName, TestValue, TestResult, ProcurmentName, ProcurmentId, Contractor, WorkOrder, Time, Date, ImagePath1, ImagePath2, ImagePath3, Attachment, MultipleImage, Camera, ENTRY_TYPE, Status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const values = [
      testRepo.ProjectID ?? null,
      testRepo.ProjectName ?? null,
      testRepo.SupplierName ?? null,
      testRepo.MaterialClass ?? null,
      testRepo.Grade ?? null,
      testRepo.Quantity ?? null,
      testRepo.Unit ?? null,
      testRepo.MaterialName ?? null,
      testRepo.MaterialId ?? null,
      testRepo.BrandName ?? null,
      testRepo.BrandApprovedName ?? null,
      testRepo.BrandApprovedId ?? null,
      testRepo.TestTypeName ?? null,
      testRepo.TestTypeId ?? null,
      testRepo.TestName ?? null,
      testRepo.TestValue ?? null,
      testRepo.TestResult ?? null,
      testRepo.ProcurmentName ?? null,
      testRepo.ProcurmentId ?? null,
      testRepo.Contractor ?? null,
      testRepo.WorkOrder ?? null,
      testRepo.Time ?? null,
      testRepo.Date ?? null,
      testRepo.ImagePath1 ?? null,
      testRepo.ImagePath2 ?? null,
      testRepo.ImagePath3 ?? null,
      testRepo.Attachment ?? null,
      testRepo.MultipleImage ?? null,
      testRepo.Camera ?? null,
      Enums.TESTREPO_ENTRY_TYPE?.OFFLINE_ENTRY ?? null,
      -1,
    ];

    if (isUpdate) values.push(testRepo.Id);

    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        values,
        (_, result) => {
          console.log('SQL Execution Successful:', result);
          resolve(result);
        },
        (_, error) => {
          console.error('SQL Execution Failed:', error.message);
          reject(error);
        },
      );
    });
  });
};

export const downloadPendingTestRepoGPL = async (testRepo, entryType) => {
  try {
    // Check if the entry already exists
    const previousData = await getTestRepoList(
      `OnlineDataId = ${testRepo.OnlineDataId}`,
    );

    if (previousData.length > 0) {
      console.log(
        `Duplicate entry found for OnlineDataId: ${testRepo.OnlineDataId}`,
      );
      return Promise.resolve(true);
    }

    let sqlQuery = `
      INSERT INTO TestRepo (
        OnlineDataId,
        MaterialName,
        BrandName,
        BrandApprovedId,
        TestTypeName,
        TestTypeId,
        ProcurmentName,
        Contractor,
        WorkOrder,
        ProjectName,
        SupplierName,
        MaterialClass,
        Grade,
        Quantity,
        ImagePath1, 
        ImagePath2, 
        ImagePath3,
        ENTRY_TYPE, 
        Status
      ) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const queryParams = [
      testRepo.OnlineDataId,
      testRepo.MaterialName,
      testRepo.BrandName,
      testRepo.BrandApprovedId,
      testRepo.TestTypeName ?? '',
      parseInt(testRepo.TestTypeId) || 0,
      testRepo.ProcurmentName,
      testRepo.Contractor,
      testRepo.WorkOrder,
      testRepo.ProjectName,
      testRepo.SupplierName,
      testRepo.MaterialClass,
      testRepo.Grade,
      testRepo.Quantity,
      testRepo.ImagePath1 ?? '',
      testRepo.ImagePath2 ?? '',
      testRepo.ImagePath3 ?? '',
      entryType,
      -1,
    ];

    return new Promise((resolve, reject) => {
      database.transaction(tx => {
        tx.executeSql(
          sqlQuery,
          queryParams,
          (_, result) => resolve(result),
          (_, error) => {
            console.error('SQL Error:', error);
            reject(error);
          },
        );
      });
    });
  } catch (e) {
    console.log('SQL Insert Error:', e);
  }
};

export function deleteTestRepo(Id) {
  let sqlQuery = `DELETE FROM TestRepo WHERE Id=${Id}`;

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

  return promise;
}

export const saveTestResult = async (testResult, masterId) => {
  // Check if already exists

  let sqlQuery = `
  INSERT INTO TestResult (
    MasterId,
    TestName,
    TestValue,
    TestResult,
    TestRemark
) VALUES (? , ?,?,?,?)  `;

  if (testResult.Id > 0) {
    sqlQuery = `UPDATE TestResult SET MasterId=?,
    TestName =?,
    TestValue =?,
    TestResult =?,
    TestRemark =?   
    WHERE Id=${testResult.Id}`;
  }

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          masterId,
          testResult.TestName,
          testResult.TestValue,
          testResult.TestResult,
          testResult.TestRemark,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          console.error('SQL Error:', error);
          reject(error);
        },
      );
    });
  });

  return promise;
};

function getTestResult(masterId) {
  let sqlQuery = ` SELECT * FROM TestResult WHERE MasterId=${masterId} `;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [],
        (_, result) => {
          const dataList = [];
          for (let i = 0; i < result.rows.length; i++) {
            let data = result.rows.item(i);
            dataList.push({
              Id: data.Id,
              MasterId: data.MasterId,
              TestName: data.TestName,
              TestValue: data.TestValue,
              TestResult: data.TestResult,
              TestRemark: data.TestRemark,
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

export function getTestRepoList(filters = '', orderBy = 'Id DESC') {
  let sqlQuery = ` SELECT * FROM TestRepo `;
  if (filters.length > 0) {
    sqlQuery += ` WHERE ${filters} `;
  }
  if (orderBy.length > 0) {
    sqlQuery += ` ORDER BY Id DESC `;
  }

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
              OnlineDataId: data.OnlineDataId,
              ProjectId: data.ProjectId,
              ProjectName: data.ProjectName,
              SupplierName: data.SupplierName,
              MaterialClass: data.MaterialClass,
              Grade: data.Grade,
              Quantity: data.Quantity,
              Unit: data.Unit,
              MaterialName: data.MaterialName,
              MaterialId: data.MaterialId,
              BrandName: data.BrandName,
              BrandApprovedName: data.BrandApprovedName,
              BrandApprovedId: data.BrandApprovedId,
              TestTypeName: data.TestTypeName,
              TestTypeId: data.TestTypeId,
              TestName: data.TestName,
              TestValue: data.TestValue,
              TestResult: data.TestResult,
              ProcurmentName: data.ProcurmentName,
              ProcurmentId: data.ProcurmentId,
              Contractor: data.Contractor,
              WorkOrder: data.WorkOrder,
              Time: data.Time,
              Date: data.Date,
              ImagePath1: data.ImagePath1,
              ImagePath2: data.ImagePath2,
              ImagePath3: data.ImagePath3,
              Attachment: data.Attachment,
              MultipleImage: data.MultipleImage,
              Camera: data.Camera,
              TestResult: [],
              Status: data.Status,
              Comment: data.Comment,
            });
          }
          for (let i = 0; i < dataList.length; i++) {
            let data = await getTestResult(dataList[i].Id);

            dataList[i].TestResult.push(...data);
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

export function updateTestRepoField(id, fieldName, fieldValue) {
  let sqlQuery = `UPDATE TestRepo SET ${fieldName} = ? WHERE Id = ?`;
  const values = [fieldValue, id];

  return new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        values,
        (_, result) => resolve(result),
        (_, error) => reject(error),
      );
    });
  });
}

/* SNAGGING RELATED FUNCTIONS */

export function updateSnaggingContractorRemarks(snaggingData) {
  let sqlQuery = `UPDATE Snagging_Master SET RootCause=?, CorrectiveAction=?, PreventiveAction=?, ImagePathContractor=?,
                    ReFixed=1 WHERE Id=${snaggingData.Id}`;
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          snaggingData.RootCause,
          snaggingData.CorrectiveAction,
          snaggingData.PreventiveAction,
          snaggingData.ImagePathContractor,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          console.log(error);
          reject(error);
        },
      );
    });
  });

  return promise;
}

export function updateSnaggingFinalStatus(status, rejectionReason, id) {
  let sqlQuery = `UPDATE Snagging_Master SET FinalStatus=?, RejectionReason=? WHERE Id=${id} `;
  status = status === 'APPROVE' ? 1 : 0;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [status, rejectionReason],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export function updateSnaggingRejectionData(isRejected, rejectionReason, id) {
  let sqlQuery = `UPDATE Snagging_Master SET IsRejected=${isRejected}, RejectionReason='${rejectionReason}' WHERE Id=${id} `;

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

  return promise;
}

export async function saveOnlineSnaggingForContractor(snaggingData) {
  //  check if already downloaded
  const previousData = await getSnaggingList(
    `OnlineDataId = ${snaggingData.OnlineId} `,
  );
  if (previousData.length > 0) {
    console.log(`Duplicate ${snaggingData.OnlineId} `);
    return new Promise((resolve, reject) => {
      resolve(true);
    });
  }

  // if (snaggingData.ImagePathContractor != null && snaggingData.ImagePathContractor.includes('ContentFiles')) {
  //     snaggingData.ImagePathContractor = await ImageDownloader.DownloadFileFromURL(snaggingData.ImagePathContractor);
  //     console.log('Downloaded Snagging Contractor Image : ', snaggingData.ImagePathContractor);
  // }

  let sqlQuery = ` INSERT INTO Snagging_Master (ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
        FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
        ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, ReFixed) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', '-1', '${snaggingData.OnlineId}', '${Enums.SNAGGING_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}', '${snaggingData.EntryDate}', ?, ?, ?, ?, -1 ) `;
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          snaggingData.ProjectID,
          snaggingData.ProjectName,
          snaggingData.PhaseId,
          snaggingData.PhaseName,
          snaggingData.TowerId,
          snaggingData.TowerName,
          snaggingData.FloorId,
          snaggingData.FloorName,
          snaggingData.FlatId,
          snaggingData.FlatNo,
          '0', // Snagging.MasterLocationId,
          snaggingData.MasterLocation,
          snaggingData.ContractorId,
          snaggingData.ContractorName,
          snaggingData.ActivityId,
          snaggingData.ActivityName,
          snaggingData.RootCause,
          snaggingData.CorrectiveAction,
          snaggingData.PreventiveAction,
          snaggingData.ImagePathContractor,
        ],
        async (_, result) => {
          let masterId = result.insertId;
          for (let i = 0; i < snaggingData.CheckListData.length; i++) {
            let singleData = snaggingData.CheckListData[i];
            let snaggingChildData = {
              ActivityId: snaggingData.ActivityId,
              GroupId: singleData.groupId,
              GroupName: singleData.groupName,
              ItemId: singleData.checkListId,
              ItemName: singleData.itemName,
              Answer: singleData.ans == null ? 'NA' : singleData.ans,
              Remarks:
                singleData.description == null ? '' : singleData.description,
              PMCDescription:
                singleData.pmcDescription == null
                  ? ''
                  : singleData.pmcDescription,
              ImagePath1: singleData.attachmentFile1Path,
              ImagePath2: singleData.attachmentFile2Path,
              ImagePath3: singleData.attachmentFile3Path,
            };
            if (
              snaggingChildData.Answer === 1 ||
              snaggingChildData.Answer === true
            ) {
              snaggingChildData.Answer = 'PASS';
            }
            if (
              snaggingChildData.Answer === 0 ||
              snaggingChildData.Answer === false
            ) {
              snaggingChildData.Answer = 'FAIL';
            }
            await saveSnagging_Child(snaggingChildData, masterId, true);
          }
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveRejectedSnaggingForContractor(snaggingData) {
  //  check if already downloaded
  const previousData = await getSnaggingList(
    `OnlineDataId = ${snaggingData.OnlineId} `,
  );
  if (previousData.length > 0) {
    console.log(`Duplicate ${snaggingData.OnlineId} `);
    return new Promise((resolve, reject) => {
      resolve(true);
    });
  }

  // if (snaggingData.ImagePathContractor != null && snaggingData.ImagePathContractor.includes('ContentFiles')) {
  //     snaggingData.ImagePathContractor = await ImageDownloader.DownloadFileFromURL(snaggingData.ImagePathContractor);
  //     console.log('Downloaded Snagging Contractor Image : ', snaggingData.ImagePathContractor);
  // }

  let sqlQuery = ` INSERT INTO Snagging_Master (ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
        FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
        ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, ReFixed)         
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, -1) `;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          snaggingData.ProjectID,
          snaggingData.ProjectName,
          snaggingData.PhaseId,
          snaggingData.PhaseName,
          snaggingData.TowerId,
          snaggingData.TowerName,
          snaggingData.FloorId,
          snaggingData.FloorName,
          snaggingData.FlatId,
          snaggingData.FlatNo,
          0, // snaggingData.MasterLocationId,
          snaggingData.MasterLocation,
          snaggingData.ContractorId,
          snaggingData.ContractorName,
          snaggingData.ActivityId,
          snaggingData.ActivityName,
          snaggingData.RejectionReason,
          1,
          snaggingData.OnlineId,
          Enums.SNAGGING_ENTRY_TYPE.REJECTED_CONTRACTOR,
          snaggingData.EntryDate,
          snaggingData.RootCause,
          snaggingData.CorrectiveAction,
          snaggingData.PreventiveAction,
          snaggingData.ImagePathContractor,
        ],
        async (_, result) => {
          let masterId = result.insertId;
          for (let i = 0; i < snaggingData.CheckListData.length; i++) {
            let singleData = snaggingData.CheckListData[i];

            let snaggingChildData = {
              ActivityId: snaggingData.ActivityId,
              GroupId: singleData.groupId,
              GroupName: singleData.groupName,
              ItemId: singleData.checkListId,
              ItemName: singleData.itemName,
              Answer: singleData.ans == null ? 'NA' : singleData.ans,
              Remarks:
                singleData.description == null ? '' : singleData.description,
              PMCDescription:
                singleData.pmcDescription == null
                  ? ''
                  : singleData.pmcDescription,
              ImagePath1: singleData.attachmentFile1Path,
              ImagePath2: singleData.attachmentFile2Path,
              ImagePath3: singleData.attachmentFile3Path,
            };
            if (
              snaggingChildData.Answer === 1 ||
              snaggingChildData.Answer === true
            ) {
              snaggingChildData.Answer = 'PASS';
            }
            if (
              snaggingChildData.Answer === 0 ||
              snaggingChildData.Answer === false
            ) {
              snaggingChildData.Answer = 'FAIL';
            }
            await saveSnagging_Child(snaggingChildData, masterId, true);
          }
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveSnaggingForPMC(snaggingData) {
  //  check if already downloaded
  const previousData = await getSnaggingList(
    `OnlineDataId = ${snaggingData.OnlineId} `,
  );
  if (previousData.length > 0) {
    console.log(`Duplicate ${snaggingData.OnlineId} `);
    return new Promise((resolve, reject) => {
      resolve(true);
    });
  }

  // if (snaggingData.ImagePathContractor != null && snaggingData.ImagePathContractor.includes('ContentFiles')) {
  //     snaggingData.ImagePathContractor = await ImageDownloader.DownloadFileFromURL(snaggingData.ImagePathContractor);
  //     console.log('Downloaded Snagging Contractor Image : ', snaggingData.ImagePathContractor);
  // }

  let sqlQuery = ` INSERT INTO Snagging_Master (ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
        FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
        ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, ReFixed)         
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, -1) `;
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          snaggingData.ProjectID,
          snaggingData.ProjectName,
          snaggingData.PhaseId,
          snaggingData.PhaseName,
          snaggingData.TowerId,
          snaggingData.TowerName,
          snaggingData.FloorId,
          snaggingData.FloorName,
          snaggingData.FlatId,
          snaggingData.FlatNo,
          0, // snaggingData.MasterLocationId,
          snaggingData.MasterLocation,
          snaggingData.ContractorId,
          snaggingData.ContractorName,
          snaggingData.ActivityId,
          snaggingData.ActivityName,
          snaggingData.RejectionReason,
          -1,
          snaggingData.OnlineId,
          Enums.SNAGGING_ENTRY_TYPE.DOWNLOADED_PMC,
          snaggingData.EntryDate,
          snaggingData.RootCause,
          snaggingData.CorrectiveAction,
          snaggingData.PreventiveAction,
          snaggingData.ImagePathContractor,
        ],
        async (_, result) => {
          let masterId = result.insertId;
          for (let i = 0; i < snaggingData.CheckListData.length; i++) {
            let singleData = snaggingData.CheckListData[i];

            let snaggingChildData = {
              ActivityId: snaggingData.ActivityId,
              GroupId: singleData.groupId,
              GroupName: singleData.groupName,
              ItemId: singleData.checkListId,
              ItemName: singleData.itemName,
              Answer: singleData.ans == null ? 'NA' : singleData.ans,
              Remarks:
                singleData.description == null ? '' : singleData.description,
              PMCDescription:
                singleData.pmcDescription == null
                  ? ''
                  : singleData.pmcDescription,
              ImagePath1: singleData.attachmentFile1Path,
              ImagePath2: singleData.attachmentFile2Path,
              ImagePath3: singleData.attachmentFile3Path,
            };
            if (
              snaggingChildData.Answer === 1 ||
              snaggingChildData.Answer === true
            ) {
              snaggingChildData.Answer = 'PASS';
            }
            if (
              snaggingChildData.Answer === 0 ||
              snaggingChildData.Answer === false
            ) {
              snaggingChildData.Answer = 'FAIL';
            }
            await saveSnagging_Child(snaggingChildData, masterId, true);
          }
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export function saveSnagging_Master(snaggingData) {
  let currentDate = DateHelper.GetCurrentDate();

  let sqlQuery = ` INSERT INTO Snagging_Master (SubmitLat, SubmitLong, UserWithinFence , Address,Distance, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
        FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
        ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, ReFixed) 
        VALUES (?,?,?,?,?,  ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', '-1', '0', '${Enums.SNAGGING_ENTRY_TYPE.OFFLINE_ENTRY}', '${currentDate}', ?, ?, ?, ?, -1) `;
  if (snaggingData.Id > 0) {
    sqlQuery = `UPDATE Snagging_Master SET  SubmitLat = ?, SubmitLong = ?, UserWithinFence  = ?, Address=?,Distance = ?, ProjectID=?, ProjectName=?, PhaseId=?, PhaseName=?, TowerId=?, TowerName=?, 
        FloorId=?, FloorName=?, FlatId=?, FlatNo=?, MasterLocationId=?, MasterLocation=?, ContractorId=?, ContractorName=?, 
        ActivityId=?, ActivityName=?, RejectionSolved=1, EntryDate='${currentDate}', RootCause=?, CorrectiveAction=?, 
        PreventiveAction=?, ImagePathContractor=? WHERE Id=${snaggingData.Id}`;
  }
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          snaggingData.SubmitLat,
          snaggingData.SubmitLong,
          snaggingData.UserWithinFence,
          snaggingData.Address,
          snaggingData.Distance,
          snaggingData.ProjectID,
          snaggingData.ProjectName,
          snaggingData.PhaseId,
          snaggingData.PhaseName,
          snaggingData.TowerId,
          snaggingData.TowerName,
          snaggingData.FloorId,
          snaggingData.FloorName,
          snaggingData.FlatId,
          snaggingData.FlatNo,
          '0', // snaggingData.MasterLocationId,
          snaggingData.MasterLocation,
          snaggingData.ContractorId,
          snaggingData.ContractorName,
          snaggingData.ActivityId,
          snaggingData.ActivityName,
          snaggingData.RootCause,
          snaggingData.CorrectiveAction,
          snaggingData.PreventiveAction,
          snaggingData.ImagePathContractor,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveSnagging_Child(
  snaggingData,
  masterId,
  clearImages = false,
) {
  // if (snaggingData.ImagePath1 != null && snaggingData.ImagePath1.includes('ContentFiles')) {
  //     snaggingData.ImagePath1 = await ImageDownloader.DownloadFileFromURL(snaggingData.ImagePath1);
  //     console.log('Downloaded Snagging 1 : ', snaggingData.ImagePath1);
  // }

  // if (snaggingData.ImagePath2 != null && snaggingData.ImagePath2.includes('ContentFiles')) {
  //     snaggingData.ImagePath2 = await ImageDownloader.DownloadFileFromURL(snaggingData.ImagePath2);
  //     console.log('Downloaded Snagging 2 : ', snaggingData.ImagePath2);
  // }

  // if (snaggingData.ImagePath3 != null && snaggingData.ImagePath3.includes('ContentFiles')) {
  //     snaggingData.ImagePath3 = await ImageDownloader.DownloadFileFromURL(snaggingData.ImagePath3);
  //     console.log('Downloaded Snagging 3 : ', snaggingData.ImagePath3);
  // }

  if (clearImages) {
    snaggingData.ImagePath1 = '';
    snaggingData.ImagePath2 = '';
    snaggingData.ImagePath3 = '';
  }

  let sqlQuery = ` INSERT INTO Snagging_Child (MasterId, ActivityId, GroupId, GroupName, ItemId, ItemName, Answer, Remarks,
            ImagePath1, ImagePath2, ImagePath3, PMCDescription) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) `;
  if (snaggingData.Id > 0) {
    sqlQuery = `UPDATE Snagging_Child SET MasterId=?, ActivityId=?, GroupId=?, GroupName=?, ItemId=?, ItemName=?, 
            Answer=?, Remarks=?, ImagePath1=?, ImagePath2=?, ImagePath3=?, PMCDescription=? WHERE Id=${snaggingData.Id}`;
  }
  promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          masterId,
          snaggingData.ActivityId,
          snaggingData.GroupId,
          snaggingData.GroupName,
          snaggingData.ItemId,
          snaggingData.ItemName,
          snaggingData.Answer,
          snaggingData.Remarks,
          snaggingData.ImagePath1,
          snaggingData.ImagePath2,
          snaggingData.ImagePath3,
          snaggingData.PMCDescription,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

function getSnaggingList_Child(masterId) {
  let sqlQuery = ` SELECT * FROM Snagging_Child WHERE MasterId=${masterId} `;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [],
        (_, result) => {
          const dataList = [];
          for (let i = 0; i < result.rows.length; i++) {
            let data = result.rows.item(i);
            dataList.push({
              Id: data.Id,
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

export function getSnaggingList(filters = '', orderBy = 'Id DESC') {
  let sqlQuery = ` SELECT * FROM Snagging_Master `;
  if (filters.length > 0) {
    sqlQuery += ` WHERE ${filters} `;
  }
  if (orderBy.length > 0) {
    sqlQuery += ` ORDER BY ${orderBy} `;
  }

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
              RootCause: data.RootCause,
              CorrectiveAction: data.CorrectiveAction,
              PreventiveAction: data.PreventiveAction,
              ImagePathContractor: data.ImagePathContractor,
              IsRejected: data.IsRejected,
              OnlineDataId: data.OnlineDataId,
              RejectionSolved: data.RejectionSolved,
              EntryDate: data.EntryDate,
              ENTRY_TYPE: data.ENTRY_TYPE,
              ReFixed: data.ReFixed,
              CheckListData: [],
            });
          }

          for (let i = 0; i < dataList.length; i++) {
            let data = await getSnaggingList_Child(dataList[i].Id);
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

export function deleteSnagging(Id) {
  let sqlQuery = `DELETE FROM Snagging_Master WHERE Id=${Id}`;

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

  return promise;
}

/* AUDIT RELATED FUNCTIONS */
export async function saveOnlineAuditForContractor(auditData) {
  //  check if already downloaded
  const previousData = await getAuditList(
    `OnlineDataId = ${auditData.OnlineId} `,
  );

  if (previousData.length > 0) {
    console.log(`Duplicate ${auditData.OnlineId} `);
    return new Promise((resolve, reject) => {
      resolve(true);
    });
  }

  // if (auditData.ImagePathContractor != null && auditData.ImagePathContractor.includes('ContentFiles')) {
  //     auditData.ImagePathContractor = await ImageDownloader.DownloadFileFromURL(auditData.ImagePathContractor);
  //     console.log('Downloaded Audit Contractor Image : ', auditData.ImagePathContractor);
  // }

  let sqlQuery = ` INSERT INTO Audit_Master (PlannerId,ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
        FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
        ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, ReFixed ) 
        VALUES (?,?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', '-1', '${auditData.OnlineId}', '${Enums.AUDIT_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}', '${auditData.EntryDate}', ?, ?, ?, ?, -1 ) `;
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          auditData.AuditPlannerId,
          auditData.ProjectID,
          auditData.ProjectName,
          auditData.PhaseId,
          auditData.PhaseName,
          auditData.TowerId,
          auditData.TowerName,
          auditData.FloorId,
          auditData.FloorName,
          auditData.FlatId,
          auditData.FlatNo,
          '0', // auditData.MasterLocationId,
          auditData.MasterLocation,
          auditData.ContractorId,
          auditData.ContractorName,
          auditData.ActivityId,
          auditData.ActivityName,
          auditData.RootCause,
          auditData.CorrectiveAction,
          auditData.PreventiveAction,
          auditData.ImagePathContractor,
        ],
        async (_, result) => {
          let masterId = result.insertId;
          for (let i = 0; i < auditData.CheckListData.length; i++) {
            let singleData = auditData.CheckListData[i];
            let auditChildData = {
              ActivityId: auditData.ActivityId,
              GroupId: singleData.groupId,
              GroupName: singleData.groupName,
              ItemId: singleData.checkListId,
              ItemName: singleData.itemName,
              Answer: singleData.ans == null ? 'NA' : singleData.ans,
              Remarks:
                singleData.description == null ? '' : singleData.description,
              PMCDescription:
                singleData.pmcDescription == null
                  ? ''
                  : singleData.pmcDescription,
              ImagePath1: singleData.attachmentFile1Path,
              ImagePath2: singleData.attachmentFile2Path,
              ImagePath3: singleData.attachmentFile3Path,
            };
            if (auditChildData.Answer === 1 || auditChildData.Answer === true) {
              auditChildData.Answer = 'PASS';
            }
            if (
              auditChildData.Answer === 0 ||
              auditChildData.Answer === false
            ) {
              auditChildData.Answer = 'FAIL';
            }
            await saveAudit_Child(auditChildData, masterId, true);
          }
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveRejectedAUDITForContractor(auditData) {
  //  check if already downloaded
  const previousData = await getAuditList(
    `OnlineDataId = ${auditData.OnlineId} `,
  );
  if (previousData.length > 0) {
    console.log(`Duplicate ${auditData.OnlineId} `);
    return new Promise((resolve, reject) => {
      resolve(true);
    });
  }

  // if (auditData.ImagePathContractor != null && auditData.ImagePathContractor.includes('ContentFiles')) {
  //     auditData.ImagePathContractor = await ImageDownloader.DownloadFileFromURL(auditData.ImagePathContractor);
  //     console.log('Downloaded Audit Contractor Image : ', auditData.ImagePathContractor);
  // }

  let sqlQuery = ` INSERT INTO Audit_Master (PlannerId,ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
        FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
        ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, ReFixed )         
        VALUES (?,?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, -1) `;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          auditData.AuditPlannerId,
          auditData.ProjectID,
          auditData.ProjectName,
          auditData.PhaseId,
          auditData.PhaseName,
          auditData.TowerId,
          auditData.TowerName,
          auditData.FloorId,
          auditData.FloorName,
          auditData.FlatId,
          auditData.FlatNo,
          0, // auditData.MasterLocationId,
          auditData.MasterLocation,
          auditData.ContractorId,
          auditData.ContractorName,
          auditData.ActivityId,
          auditData.ActivityName,
          auditData.RejectionReason,
          1,
          auditData.OnlineId,
          Enums.AUDIT_ENTRY_TYPE.REJECTED_CONTRACTOR,
          auditData.EntryDate,
          auditData.RootCause,
          auditData.CorrectiveAction,
          auditData.PreventiveAction,
          auditData.ImagePathContractor,
        ],
        async (_, result) => {
          let masterId = result.insertId;
          for (let i = 0; i < auditData.CheckListData.length; i++) {
            let singleData = auditData.CheckListData[i];

            let auditChildData = {
              ActivityId: auditData.ActivityId,
              GroupId: singleData.groupId,
              GroupName: singleData.groupName,
              ItemId: singleData.checkListId,
              ItemName: singleData.itemName,
              Answer: singleData.ans == null ? 'NA' : singleData.ans,
              Remarks:
                singleData.description == null ? '' : singleData.description,
              PMCDescription:
                singleData.pmcDescription == null
                  ? ''
                  : singleData.pmcDescription,
              ImagePath1: singleData.attachmentFile1Path,
              ImagePath2: singleData.attachmentFile2Path,
              ImagePath3: singleData.attachmentFile3Path,
            };
            if (auditChildData.Answer === 1 || auditChildData.Answer === true) {
              auditChildData.Answer = 'PASS';
            }
            if (
              auditChildData.Answer === 0 ||
              auditChildData.Answer === false
            ) {
              auditChildData.Answer = 'FAIL';
            }
            await saveAudit_Child(auditChildData, masterId, true);
          }
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveAUDITForPMC(auditData) {
  //  check if already downloaded
  const previousData = await getAuditList(
    `OnlineDataId = ${auditData.OnlineId} `,
  );

  if (previousData.length > 0) {
    console.log(`Duplicate ${auditData.OnlineId} `);
    return new Promise((resolve, reject) => {
      resolve(true);
    });
  }

  // if (auditData.ImagePathContractor != null && auditData.ImagePathContractor.includes('ContentFiles')) {
  //     auditData.ImagePathContractor = await ImageDownloader.DownloadFileFromURL(auditData.ImagePathContractor);
  //     console.log('Downloaded Audit Contractor Image : ', auditData.ImagePathContractor);
  // }

  let sqlQuery = ` INSERT INTO Audit_Master (PlannerId, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
        FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
        ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, ReFixed)         
        VALUES (?,?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, -1) `;
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          auditData.PlannerId,
          auditData.ProjectID,
          auditData.ProjectName,
          auditData.PhaseId,
          auditData.PhaseName,
          auditData.TowerId,
          auditData.TowerName,
          auditData.FloorId,
          auditData.FloorName,
          auditData.FlatId,
          auditData.FlatNo,
          0, // auditData.MasterLocationId,
          auditData.MasterLocation,
          auditData.ContractorId,
          auditData.ContractorName,
          auditData.ActivityId,
          auditData.ActivityName,
          auditData.RejectionReason,
          -1,
          auditData.OnlineId,
          Enums.AUDIT_ENTRY_TYPE.DOWNLOADED_PMC,
          auditData.EntryDate,
          auditData.RootCause,
          auditData.CorrectiveAction,
          auditData.PreventiveAction,
          auditData.ImagePathContractor,
        ],
        async (_, result) => {
          let masterId = result.insertId;
          for (let i = 0; i < auditData.CheckListData.length; i++) {
            let singleData = auditData.CheckListData[i];

            let auditChildData = {
              Status: 1,
              ActivityId: auditData.ActivityId,
              GroupId: singleData.groupId,
              GroupName: singleData.groupName,
              ItemId: singleData.checkListId,
              ItemName: singleData.itemName,
              Answer: singleData.ans == null ? 'NA' : singleData.ans,
              Remarks:
                singleData.description == null ? '' : singleData.description,
              PMCDescription:
                singleData.pmcDescription == null
                  ? ''
                  : singleData.pmcDescription,
              ImagePath1: singleData.attachmentFile1Path,
              ImagePath2: singleData.attachmentFile2Path,
              ImagePath3: singleData.attachmentFile3Path,
            };
            if (auditChildData.Answer === 1 || auditChildData.Answer === true) {
              auditChildData.Answer = 'PASS';
            }
            if (
              auditChildData.Answer === 0 ||
              auditChildData.Answer === false
            ) {
              auditChildData.Answer = 'FAIL';
            }
            await saveAudit_Child(auditChildData, masterId, true);
          }
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

//! audit planner
export async function saveAuditPlannerForPMC(auditPlannerData) {
  // Check if already exists
  const previousData = await getAuditPlannerList(
    `OnlineId = ${auditPlannerData.OnlineId}`,
  );

  if (previousData.length > 0) {
    console.log(`Duplicate ${auditPlannerData.OnlineId}`);
    return new Promise((resolve, reject) => {
      resolve(true);
    });
  }

  let sqlQuery = `
    INSERT INTO Audit_Planner1 (
      ProjectID,
      ProjectName,
      PhaseId,
      PhaseName,
      EntryDate,
      TowerId,
      TowerName,
      OnlineId,      
      StartDate,
      EndDate,
      AuditPlannerTypeId
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ? ,?)
  `;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          auditPlannerData.ProjectID,
          auditPlannerData.ProjectName,
          auditPlannerData.PhaseId,
          auditPlannerData.PhaseName,
          auditPlannerData?.AuditDate,
          auditPlannerData.TowerId,
          auditPlannerData.TowerName,
          auditPlannerData.OnlineId,
          auditPlannerData.StartDate,
          auditPlannerData.EndDate,
          auditPlannerData.AuditPlannerTypeId,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          console.error('SQL Error:', error);
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveAudit_Master(auditData) {
  let currentDate = DateHelper.GetCurrentDate();

  let sqlQuery = ` INSERT INTO Audit_Master1 (AuditPlannerTypeId, SqftArea, PlannerId,ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
      FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
      ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, ReFixed) 
      VALUES (?,?,?,?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', '-1', '0', '${Enums.AUDIT_ENTRY_TYPE.OFFLINE_ENTRY}', '${currentDate}', ?, ?, ?, ?, -1) `;
  if (auditData.Id > 0) {
    sqlQuery = `UPDATE Audit_Master1 SET AuditPlannerTypeId = ?, SqftArea=?, PlannerId=?, ProjectID=?, ProjectName=?, PhaseId=?, PhaseName=?, TowerId=?, TowerName=?, 
        FloorId=?, FloorName=?, FlatId=?, FlatNo=?, MasterLocationId=?, MasterLocation=?, ContractorId=?, ContractorName=?, 
        ActivityId=?, ActivityName=?, RejectionSolved=1, EntryDate='${currentDate}', RootCause=?, CorrectiveAction=?, 
        PreventiveAction=?, ImagePathContractor=? WHERE Id=${auditData.Id}`;
  }
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          auditData.AuditPlannerTypeId,
          auditData.SqftArea,
          auditData.PlannerId,
          auditData.ProjectID,
          auditData.ProjectName,
          auditData.PhaseId,
          auditData.PhaseName,
          auditData.TowerId,
          auditData.TowerName,
          auditData.FloorId,
          auditData.FloorName,
          auditData.FlatId,
          auditData.FlatNo,
          '0', // auditData.MasterLocationId,
          auditData.MasterLocation,
          auditData.ContractorId,
          auditData.ContractorName,
          auditData.ActivityId,
          auditData.ActivityName,
          auditData.RootCause,
          auditData.CorrectiveAction,
          auditData.PreventiveAction,
          auditData.ImagePathContractor,
        ],
        (_, result) => {
          console.log('result', result);
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveAudit_Child(
  auditData = {},
  masterId = 0,
  clearImages = false,
) {
  if (clearImages) {
    auditData.ImagePath1 = '';
    auditData.ImagePath2 = '';
    auditData.ImagePath3 = '';
  }

  // Prepare SQL query
  let sqlQuery = `
    INSERT INTO Audit_Child (
      Status, MasterId, ActivityId, GroupId, GroupName, ItemId, ItemName, Answer, Remarks, ImagePath1, ImagePath2, ImagePath3, PMCDescription
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  const params = [
    1, // Default Status
    masterId,
    auditData.ActivityId,
    auditData.GroupId,
    auditData.GroupName,
    auditData.ItemId,
    auditData.ItemName,
    auditData.Answer,
    auditData.Remarks,
    auditData.ImagePath1,
    auditData.ImagePath2,
    auditData.ImagePath3,
    auditData.PMCDescription,
  ];

  if (auditData.Id > 0) {
    sqlQuery = `
      UPDATE Audit_Child 
      SET Status=?, MasterId=?, ActivityId=?, GroupId=?, GroupName=?, ItemId=?, ItemName=?, Answer=?, Remarks=?, ImagePath1=?, ImagePath2=?, ImagePath3=?, PMCDescription=?
      WHERE Id=?`;
    params.push(auditData.Id); // Add Id for the WHERE clause
  }

  // Return a promise to handle the database transaction
  return new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        params,
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          console.error('Error while saving Audit_Child:', error);
          reject(error || 'Unknown SQL error');
        },
      );
    });
  });
}

function getAuditList_Child(masterId) {
  let sqlQuery = ` SELECT * FROM Audit_Child WHERE MasterId=${masterId} `;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [],
        (_, result) => {
          const dataList = [];
          for (let i = 0; i < result.rows.length; i++) {
            let data = result.rows.item(i);
            dataList.push({
              Id: data.Id,
              Staus: data.Status,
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
export async function getAuditChecklist_child_all(
  filters = '',
  orderBy = 'Id DESC',
) {
  let sqlQuery = ` SELECT * FROM Audit_Child `;

  if (filters.length > 0) {
    sqlQuery += ` WHERE ${filters} `;
  }
  if (orderBy.length > 0) {
    sqlQuery += ` ORDER BY ${orderBy} `;
  }
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [],
        (_, result) => {
          const dataList = [];
          for (let i = 0; i < result.rows.length; i++) {
            let data = result.rows.item(i);
            dataList.push({
              Id: data.Id,
              Staus: data.Status,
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

export function updateAuditChildStatus(id, masterId, status) {
  const sqlQuery = `UPDATE Audit_Child SET Status = ?, MasterId = ?  WHERE Id = ${id}`;

  return new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [status, masterId],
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
// it used in delet photo in draft audit checklist

export function updateAuditChildImagePath(id, imagePathKey, key) {
  console.log('keyy', key);
  const sqlQuery = `UPDATE Audit_Child SET ${imagePathKey} = ? WHERE Id = ?`;

  return new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [key, id], // Secure parameter binding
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

export function getAuditList(filters = '', orderBy = 'Id DESC') {
  let sqlQuery = ` SELECT * FROM Audit_Master1 `;
  if (filters.length > 0) {
    sqlQuery += ` WHERE ${filters} `;
  }
  if (orderBy.length > 0) {
    sqlQuery += ` ORDER BY ${orderBy} `;
  }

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
              PlannerId: data.PlannerId,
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
              RootCause: data.RootCause,
              CorrectiveAction: data.CorrectiveAction,
              PreventiveAction: data.PreventiveAction,
              ImagePathContractor: data.ImagePathContractor,
              IsRejected: data.IsRejected,
              OnlineDataId: data.OnlineDataId,
              RejectionSolved: data.RejectionSolved,
              EntryDate: data.EntryDate,
              ENTRY_TYPE: data.ENTRY_TYPE,
              ReFixed: data.ReFixed,
              SqftArea: data.SqftArea,
              AuditPlannerTypeId: data.AuditPlannerTypeId,
              CheckListData: [],
            });
          }

          for (let i = 0; i < dataList.length; i++) {
            let data = await getAuditList_Child(dataList[i].Id);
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

export function deleteAuditChild(Id) {
  let sqlQuery = `DELETE FROM Audit_Child WHERE Id=${Id}`;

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

  return promise;
}

// audit planner check
export function getAuditPlannerList(filters = '', orderBy = 'OnlineId DESC') {
  let sqlQuery = ` SELECT * FROM Audit_Planner1 `;
  if (filters.length > 0) {
    sqlQuery += ` WHERE ${filters} `;
  }
  if (orderBy.length > 0) {
    sqlQuery += ` ORDER BY OnlineId DESC `;
  }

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
              PlanId: data.Id,
              ProjectID: data.ProjectID,
              ProjectName: data.ProjectName,
              PhaseId: data.PhaseId,
              PhaseName: data.PhaseName,
              EntryDate: data.EntryDate,
              TowerId: data.TowerId,
              TowerName: data.TowerName,
              OnlineId: data.OnlineId,
              StartDate: data.StartDate,
              EndDate: data.EndDate,
              AuditPlannerTypeId: data.AuditPlannerTypeId,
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

export function deleteAudit(Id) {
  let sqlQuery = `DELETE FROM Audit_Master1 WHERE Id=${Id}`;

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

  return promise;
}

// geo fence

export const saveGeoFence = async geoFensData => {
  // Check if already exists
  console.log(geoFensData);
  let sqlQuery = `
    INSERT INTO GeoFence (
      ProjectID,
      ProjectName,
      PhaseId,
      PhaseName,    
      TowerId,
      TowerName,
      Latitude,      
      Longitude,
      Radius , 
      Location      
    ) VALUES (?,?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  if (geoFensData.Id > 0) {
    sqlQuery = `UPDATE GeoFence SET  ProjectID = ?,
    ProjectName = ?,
    PhaseId = ?,
    PhaseName = ?,    
    TowerId = ?,
    TowerName = ?,
    Latitude = ?,      
    Longitude = ?,
    Radius = ? ,
    Location = ?       
    WHERE Id=${geoFensData.Id}`;
  } else {
    const previousData = await getGeoFenceList(
      `TowerId = ${geoFensData.TowerId}`,
    );

    if (previousData.length > 0) {
      console.log(`Duplicate ${geoFensData.TowerId}`);
      return true;
    }
  }

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          geoFensData.ProjectID,
          geoFensData.ProjectName,
          geoFensData.PhaseId,
          geoFensData.PhaseName,
          geoFensData.TowerId,
          geoFensData.TowerName,
          geoFensData.Latitude,
          geoFensData.Longitude,
          geoFensData.Radius,
          geoFensData.Location,
        ],
        (_, result) => {
          console.log('daaaa', result);
          resolve(result);
        },
        (_, error) => {
          console.error('SQL Error:', error);
          reject(error);
        },
      );
    });
  });

  return promise;
};

export function getGeoFenceList(filters = '', orderBy = 'Id DESC') {
  let sqlQuery = ` SELECT * FROM GeoFence `;
  if (filters.length > 0) {
    sqlQuery += ` WHERE ${filters} `;
  }
  if (orderBy.length > 0) {
    sqlQuery += ` ORDER BY Id DESC `;
  }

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
              ProjectID: data.ProjectID,
              ProjectName: data.ProjectName,
              PhaseId: data.PhaseId,
              PhaseName: data.PhaseName,
              TowerId: data.TowerId,
              TowerName: data.TowerName,
              OnlineId: data.OnlineId,
              Latitude: data.Latitude,
              Longitude: data.Longitude,
              Radius: data.Radius,
              Location: data.Location,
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

export function deleteGeoFence(Id) {
  let sqlQuery = `DELETE FROM GeoFence WHERE Id=${Id}`;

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

  return promise;
}

// wir realated function

export function updateWIRRejectionData(isRejected, id) {
  let sqlQuery = `UPDATE WorkInspection_Master SET IsRejected=${isRejected}  WHERE Id=${id} `;
  console.log(id, ' Is ', isRejected);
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

  return promise;
}

export async function saveOnlineWIRForPMC(wirData, entryType) {
  //  check if already downloaded

  const previousData = await getWirList(`OnlineDataId = ${wirData.OnlineId} `);

  if (previousData.length > 0) {
    console.log(`Duplicate ${wirData.OnlineId} `);

    return new Promise((resolve, reject) => {
      resolve(true);
    });
  }
  let sqlQuery = ` INSERT INTO WorkInspection_Master (TowerInchargeId, TowerInchargeName, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
          FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
          ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate) 
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', -1, '${wirData.OnlineId}', '${entryType}', '${wirData.EntryDate}' ) `;
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          wirData.TowerInchargeId,
          wirData.TowerInchargeName,
          wirData.ProjectID,
          wirData.ProjectName,
          wirData.PhaseId,
          wirData.PhaseName,
          wirData.TowerId,
          wirData.TowerName,
          wirData.FloorId,
          wirData.FloorName,
          wirData.FlatId,
          wirData.FlatNo,
          '0', // wirData.MasterLocationId,
          wirData.MasterLocation,
          wirData.ContractorId,
          wirData.ContractorName,
          wirData.ActivityId,
          wirData.ActivityName,
        ],
        async (_, result) => {
          let masterId = result.insertId;
          for (let i = 0; i < wirData.CheckListData.length; i++) {
            let singleData = wirData.CheckListData[i];
            let wirChildData = {
              ActivityId: wirData.ActivityId,
              GroupId: singleData.groupId,
              GroupName: singleData.groupName,
              ItemId: singleData.checkListId,
              ItemName: singleData.itemName,
              Answer: singleData.ans == null ? 'NA' : singleData.ans,
              Remarks:
                singleData.description == null ? '' : singleData.description,
              PMCDescription:
                singleData.pmcDescription == null
                  ? ''
                  : singleData.pmcDescription,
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
            await saveWIR_Child(wirChildData, masterId, true);
          }
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveWIRForQAApprovalPending(wirData) {
  //  check if already downloaded
  const previousData = await getWirList(`OnlineDataId = ${wirData.OnlineId} `);
  if (previousData.length > 0) {
    console.log(`Duplicate ${wirData.OnlineId} `);
    return new Promise((resolve, reject) => {
      resolve(true);
    });
  }
  let sqlQuery = ` INSERT INTO WorkInspection_Master (TowerInchargeId, TowerInchargeName, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
          FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
          ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate, IsQAApproved) 
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', -1, '${wirData.OnlineId}', '${Enums.WIR_ENTRY_TYPE.QA_APPROVAL_PENDING}', '${wirData.EntryDate}', -1) `;
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          wirData.TowerInchargeId,
          wirData.TowerInchargeName,
          wirData.ProjectID,
          wirData.ProjectName,
          wirData.PhaseId,
          wirData.PhaseName,
          wirData.TowerId,
          wirData.TowerName,
          wirData.FloorId,
          wirData.FloorName,
          wirData.FlatId,
          wirData.FlatNo,
          '0', // wirData.MasterLocationId,
          wirData.MasterLocation,
          wirData.ContractorId,
          wirData.ContractorName,
          wirData.ActivityId,
          wirData.ActivityName,
        ],
        async (_, result) => {
          let masterId = result.insertId;
          for (let i = 0; i < wirData.CheckListData.length; i++) {
            let singleData = wirData.CheckListData[i];
            let wirChildData = {
              ActivityId: wirData.ActivityId,
              GroupId: singleData.groupId,
              GroupName: singleData.groupName,
              ItemId: singleData.checkListId,
              ItemName: singleData.itemName,
              Answer: singleData.ans == null ? 'NA' : singleData.ans,
              Remarks:
                singleData.description == null ? '' : singleData.description,
              PMCDescription:
                singleData.pmcDescription == null
                  ? ''
                  : singleData.pmcDescription,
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
            await saveWIR_Child(wirChildData, masterId, true);
          }
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export function updateWIRQAApprovalStatus(wirId, isApproved) {
  let sqlQuery = `UPDATE WorkInspection_Master SET IsQAApproved=? WHERE Id=${wirId}`;
  //console.log("Saving NC Approval ", wirId + " -> ", isApproved);
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [isApproved],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveRejectedWIRForContractor(wirData) {
  //  check if already downloaded
  const previousData = await getWirList(`OnlineDataId = ${wirData.OnlineId} `);
  if (previousData.length > 0) {
    console.log(`Duplicate ${wirData.OnlineId} `);
    return new Promise((resolve, reject) => {
      resolve(true);
    });
  }

  let sqlQuery = ` INSERT INTO WorkInspection_Master (TowerInchargeId, TowerInchargeName, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
          FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
          ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate, RejectionSolved) 
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', '1', '${wirData.OnlineId}', '${Enums.WIR_ENTRY_TYPE.REJECTED_CONTRACTOR}', '${wirData.EntryDate}', -1) `;
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          wirData.TowerInchargeId,
          wirData.TowerInchargeName,
          wirData.ProjectID,
          wirData.ProjectName,
          wirData.PhaseId,
          wirData.PhaseName,
          wirData.TowerId,
          wirData.TowerName,
          wirData.FloorId,
          wirData.FloorName,
          wirData.FlatId,
          wirData.FlatNo,
          '0', // wirData.MasterLocationId,
          wirData.MasterLocation,
          wirData.ContractorId,
          wirData.ContractorName,
          wirData.ActivityId,
          wirData.ActivityName,
        ],
        async (_, result) => {
          let masterId = result.insertId;
          for (let i = 0; i < wirData.CheckListData.length; i++) {
            let singleData = wirData.CheckListData[i];

            let wirChildData = {
              ActivityId: wirData.ActivityId,
              GroupId: singleData.groupId,
              GroupName: singleData.groupName,
              ItemId: singleData.checkListId,
              ItemName: singleData.itemName,
              Answer: singleData.ans == null ? 'NA' : singleData.ans,
              Remarks:
                singleData.description == null ? '' : singleData.description,
              PMCDescription:
                singleData.pmcDescription == null
                  ? ''
                  : singleData.pmcDescription,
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
            await saveWIR_Child(wirChildData, masterId, true);
          }
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export function saveWIR_Master(wirData) {
  let currentDate = DateHelper.GetCurrentDate();

  let sqlQuery = ` INSERT INTO WorkInspection_Master (SubmitLat, SubmitLong, UserWithinFence , Address,Distance,  TowerInchargeId, TowerInchargeName, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
          FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
          ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate) 
          VALUES (?,?,?,?,?,  ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', '-1', '0', '${Enums.WIR_ENTRY_TYPE.OFFLINE_ENTRY}', '${currentDate}') `;
  if (wirData.Id > 0) {
    sqlQuery = `UPDATE WorkInspection_Master SET SubmitLat = ?, SubmitLong = ?, UserWithinFence  = ?, Address=?,Distance = ?,  TowerInchargeId=?, TowerInchargeName=?, ProjectID=?, ProjectName=?, PhaseId=?, PhaseName=?, TowerId=?, TowerName=?, 
          FloorId=?, FloorName=?, FlatId=?, FlatNo=?, MasterLocationId=?, MasterLocation=?, ContractorId=?, ContractorName=?, 
          ActivityId=?, ActivityName=?, RejectionSolved=1, EntryDate='${currentDate}' WHERE Id=${wirData.Id}`;
  }
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          wirData.SubmitLat,
          wirData.SubmitLong,
          wirData.UserWithinFence,
          wirData.Address,
          wirData.Distance,
          wirData.TowerInchargeId,
          wirData.TowerInchargeName,
          wirData.ProjectID,
          wirData.ProjectName,
          wirData.PhaseId,
          wirData.PhaseName,
          wirData.TowerId,
          wirData.TowerName,
          wirData.FloorId,
          wirData.FloorName,
          wirData.FlatId,
          wirData.FlatNo,
          '0', // wirData.MasterLocationId,
          wirData.MasterLocation,
          wirData.ContractorId,
          wirData.ContractorName,
          wirData.ActivityId,
          wirData.ActivityName,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveWIR_Child(wirData, masterId, clearImages = false) {
  // if (wirData.ImagePath1 != null && wirData.ImagePath1.includes('ContentFiles')) {
  //     wirData.ImagePath1 = await ImageDownloader.DownloadFileFromURL(wirData.ImagePath1);
  //     console.log('Downloaded 1 : ', wirData.ImagePath1);
  // }

  // if (wirData.ImagePath2 != null && wirData.ImagePath2.includes('ContentFiles')) {
  //     wirData.ImagePath2 = await ImageDownloader.DownloadFileFromURL(wirData.ImagePath2);
  //     console.log('Downloaded 2 : ', wirData.ImagePath2);
  // }

  // if (wirData.ImagePath3 != null && wirData.ImagePath3.includes('ContentFiles')) {
  //     wirData.ImagePath3 = await ImageDownloader.DownloadFileFromURL(wirData.ImagePath3);
  //     console.log('Downloaded 3 : ', wirData.ImagePath3);
  // }

  // ---- NOW we have history data so no need to store image path
  if (clearImages) {
    wirData.ImagePath1 = '';
    wirData.ImagePath2 = '';
    wirData.ImagePath3 = '';
  }

  let sqlQuery = ` INSERT INTO WorkInspection_Child (MasterId, ActivityId, GroupId, GroupName, ItemId, ItemName, Answer, Remarks,
              ImagePath1, ImagePath2, ImagePath3, PMCDescription) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) `;
  if (wirData.Id > 0) {
    sqlQuery = `UPDATE WorkInspection_Child SET MasterId=?, ActivityId=?, GroupId=?, GroupName=?, ItemId=?, ItemName=?, 
              Answer=?, Remarks=?, ImagePath1=?, ImagePath2=?, ImagePath3=?, PMCDescription=? WHERE Id=${wirData.Id}`;
  }
  promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          masterId,
          wirData.ActivityId,
          wirData.GroupId,
          wirData.GroupName,
          wirData.ItemId,
          wirData.ItemName,
          wirData.Answer,
          wirData.Remarks,
          wirData.ImagePath1,
          wirData.ImagePath2,
          wirData.ImagePath3,
          wirData.PMCDescription,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

function getWirList_Child(masterId) {
  let sqlQuery = ` SELECT * FROM WorkInspection_Child WHERE MasterId=${masterId} `;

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

export function getWirList(
  filters = '',
  orderBy = 'Id DESC',
  limit,
  offset,
  filtersOffline,
) {
  let sqlQuery = ` SELECT * FROM WorkInspection_Master `;
  if (filters.length > 0) {
    sqlQuery += ` WHERE ${filters} `;
  }
  if (orderBy.length > 0) {
    sqlQuery += ` ORDER BY ${orderBy} `;
  }

  if (limit > 0 || limit !== undefined) {
    sqlQuery += `LIMIT ${limit} OFFSET ${offset} `;
  }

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
              CheckListData: [],
            });
          }

          for (let i = 0; i < dataList.length; i++) {
            data = await getWirList_Child(dataList[i].Id);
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

export function deleteWIR(Id) {
  let sqlQuery = `DELETE FROM WorkInspection_Master WHERE Id=${Id}`;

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

  return promise;
}

export function updateAuditContractorRemarks(auditData) {
  let sqlQuery = `UPDATE Audit_Master SET RootCause=?, CorrectiveAction=?, PreventiveAction=?, ImagePathContractor=?,
                      ReFixed=1 WHERE Id=${auditData.Id}`;
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          auditData.RootCause,
          auditData.CorrectiveAction,
          auditData.PreventiveAction,
          auditData.ImagePathContractor,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          console.log(error);
          reject(error);
        },
      );
    });
  });

  return promise;
}

export function updateAuditFinalStatus(status, rejectionReason, id) {
  let sqlQuery = `UPDATE Audit_Master SET FinalStatus=?, RejectionReason=? WHERE Id=${id} `;
  status = status === 'APPROVE' ? 1 : 0;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [status, rejectionReason],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export function updateAuditRejectionData(isRejected, rejectionReason, id) {
  let sqlQuery = `UPDATE Audit_Master SET IsRejected=${isRejected}, RejectionReason='${rejectionReason}' WHERE Id=${id} `;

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

  return promise;
}

// =====>    NC Related Functions

export function saveNC(ncData) {
  let sqlQuery = ` INSERT INTO NonCompliance (SubmitLat, SubmitLong, UserWithinFence , Address,Distance, TowerInchargeId, TowerInchargeName, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, FloorId, FloorName, FlatId, FlatNo,
        MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, ActivityName, NCId, NCName,
        SeverityId, SeverityName, NatureOfOccurrenceId, NatureOfOccurrenceName, NCComments, ClosureDate, ImagePath, ImagePath2, ImagePath3,
        IsOnlineUploaded, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, IsDownloadedFromOnline, FinalStatus,
        OnlineDataId, ENTRY_TYPE, RejectionReason, ReFixed, InsertedOn) 
        VALUES (?,?,?,?,?,  ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, '', '', '', '', 0, -1, 0, '${Enums.NC_ENTRY_TYPE.OFFLINE_ENTRY}', '', 0, '')`;
  if (ncData.Id > 0) {
    sqlQuery = `UPDATE NonCompliance SET SubmitLat = ?, SubmitLong = ?, UserWithinFence  = ?, Address=?,Distance = ?, TowerInchargeId=?, TowerInchargeName=?, ProjectID=?, ProjectName=?, PhaseId=?, PhaseName=?, TowerId=?, TowerName=?, 
        FloorId=?, FloorName=?, FlatId=?, FlatNo=?,
        MasterLocationId=?, MasterLocation=?, ContractorId=?, ContractorName=?, ActivityId=?, ActivityName=?, NCId=?, NCName=?,
        SeverityId=?, SeverityName=?, NatureOfOccurrenceId=?, NatureOfOccurrenceName=?, NCComments=?, ClosureDate=?, ImagePath=?,
        ImagePath2=?, ImagePath3=? 
        WHERE Id=${ncData.Id}`;
  }
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          ncData.SubmitLat,
          ncData.SubmitLong,
          ncData.UserWithinFence,
          ncData.Address,
          ncData.Distance,
          ncData.TowerInchargeId,
          ncData.TowerInchargeName,
          ncData.ProjectID,
          ncData.ProjectName,
          ncData.PhaseId,
          ncData.PhaseName,
          ncData.TowerId,
          ncData.TowerName,
          ncData.FloorId,
          ncData.FloorName,
          ncData.FlatId,
          ncData.FlatNo,
          '0', // Master Location Id
          ncData.MasterLocation,
          ncData.ContractorId,
          ncData.ContractorName,
          ncData.ActivityId,
          ncData.ActivityName,
          ncData.NCId,
          ncData.NCName,
          ncData.SeverityId,
          ncData.SeverityName,
          ncData.NatureOfOccurrenceId,
          ncData.NatureOfOccurrenceName,
          ncData.NCComments,
          ncData.ClosureDate,
          ncData.ImagePath,
          ncData.ImagePath2,
          ncData.ImagePath3,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          console.log('ERROR', error);
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveOnlineNCForContractor(ncData) {
  //  check if already downloaded
  const previousData = await getNcList(`OnlineDataId = ${ncData.OnlineId} `);
  if (previousData.length > 0) {
    console.log(`Duplicate ${ncData.OnlineId} `);
    return new Promise((resolve, reject) => {
      resolve(true);
    });
  }

  // if (ncData.ImagePath != null && ncData.ImagePath.includes('ContentFiles')) {
  //     ncData.ImagePath = await ImageDownloader.DownloadFileFromURL(ncData.ImagePath);
  //     console.log('Downloaded NC Image : ', ncData.ImagePath);
  // }

  let sqlQuery = ` INSERT INTO NonCompliance (TowerInchargeId, TowerInchargeName, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, FloorId, FloorName, FlatId, FlatNo,
        MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, ActivityName, NCId, NCName,
        SeverityId, SeverityName, NatureOfOccurrenceId, NatureOfOccurrenceName, NCComments, ClosureDate, ImagePath, ImagePath2, ImagePath3,
        IsOnlineUploaded, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, IsDownloadedFromOnline, FinalStatus,
        OnlineDataId, ENTRY_TYPE, RejectionReason, ReFixed, InsertedOn) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, '', '', '', '', 1, -1, ?, '${Enums.NC_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}', '', 0, '${ncData.InsertedOn}')`;
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          ncData.TowerInchargeId,
          ncData.TowerInchargeName,
          ncData.ProjectID,
          ncData.ProjectName,
          ncData.PhaseId,
          ncData.PhaseName,
          ncData.TowerId,
          ncData.TowerName,
          ncData.FloorId,
          ncData.FloorName,
          ncData.FlatId,
          ncData.FlatNo,
          0, //ncData.MasterLocationId,
          ncData.MasterLocation,
          ncData.ContractorId,
          ncData.ContractorName,
          ncData.ActivityId,
          ncData.ActivityName,
          ncData.NCId,
          ncData.NCName,
          ncData.SeverityId,
          ncData.SeverityName,
          ncData.NatureOfOccurrenceId,
          ncData.NatureOfOccurrenceName,
          ncData.NCComments,
          DateHelper.ConvertToUserFormat(ncData.ClosureDate),
          ncData.ImagePath,
          ncData.ImagePath2,
          ncData.ImagePath3,
          ncData.OnlineId,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveOnlineNCForQAApprovalPending(ncData) {
  //  check if already downloaded
  const previousData = await getNcList(`OnlineDataId = ${ncData.OnlineId} `);
  if (previousData.length > 0) {
    console.log(`Duplicate ${ncData.OnlineId} `);
    return new Promise((resolve, reject) => {
      resolve(true);
    });
  }

  let sqlQuery = ` INSERT INTO NonCompliance (TowerInchargeId, TowerInchargeName, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, FloorId, FloorName, FlatId, FlatNo,
        MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, ActivityName, NCId, NCName,
        SeverityId, SeverityName, NatureOfOccurrenceId, NatureOfOccurrenceName, NCComments, ClosureDate, ImagePath, ImagePath2, ImagePath3,
        IsOnlineUploaded, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, IsDownloadedFromOnline, FinalStatus,
        OnlineDataId, ENTRY_TYPE, RejectionReason, ReFixed, InsertedOn, IsQAApproved) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, '', '', '', '', 1, -1, ?, '${Enums.NC_ENTRY_TYPE.QA_APPROVAL_PENDING}', '', 0, '${ncData.InsertedOn}', -1)`;
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          ncData.TowerInchargeId,
          ncData.TowerInchargeName,
          ncData.ProjectID,
          ncData.ProjectName,
          ncData.PhaseId,
          ncData.PhaseName,
          ncData.TowerId,
          ncData.TowerName,
          ncData.FloorId,
          ncData.FloorName,
          ncData.FlatId,
          ncData.FlatNo,
          0, //ncData.MasterLocationId,
          ncData.MasterLocation,
          ncData.ContractorId,
          ncData.ContractorName,
          ncData.ActivityId,
          ncData.ActivityName,
          ncData.NCId,
          ncData.NCName,
          ncData.SeverityId,
          ncData.SeverityName,
          ncData.NatureOfOccurrenceId,
          ncData.NatureOfOccurrenceName,
          ncData.NCComments,
          DateHelper.ConvertToUserFormat(ncData.ClosureDate),
          ncData.ImagePath,
          ncData.ImagePath2,
          ncData.ImagePath3,
          ncData.OnlineId,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveRejectedNCForContractor(ncData) {
  //  check if already downloaded
  const previousData = await getNcList(`OnlineDataId = ${ncData.OnlineId} `);
  if (previousData.length > 0) {
    console.log(`Duplicate ${ncData.OnlineId} `);
    return new Promise((resolve, reject) => {
      resolve(true);
    });
  }

  // if (ncData.ImagePath != null && ncData.ImagePath.includes('ContentFiles')) {
  //     ncData.ImagePath = await ImageDownloader.DownloadFileFromURL(ncData.ImagePath);
  //     console.log('Downloaded NC Image : ', ncData.ImagePath);
  // }

  // if (ncData.ImagePathContractor != null && ncData.ImagePathContractor.includes('ContentFiles')) {
  //     ncData.ImagePathContractor = await ImageDownloader.DownloadFileFromURL(ncData.ImagePathContractor);
  //     console.log('Downloaded NC Image : ', ncData.ImagePathContractor);
  // }

  let sqlQuery = ` INSERT INTO NonCompliance (TowerInchargeId, TowerInchargeName, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, FloorId, FloorName, FlatId, FlatNo,
        MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, ActivityName, NCId, NCName,
        SeverityId, SeverityName, NatureOfOccurrenceId, NatureOfOccurrenceName, NCComments, ClosureDate, ImagePath, ImagePath2, ImagePath3,
        IsOnlineUploaded, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, ImagePathContractor2, ImagePathContractor3, IsDownloadedFromOnline, FinalStatus,
        OnlineDataId, ENTRY_TYPE, RejectionReason, ReFixed, InsertedOn) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?, ?, ?, 1, -1, ?, '${Enums.NC_ENTRY_TYPE.REJECTED_CONTRACTOR}', ?, 0, '${ncData.InsertedOn}')`;
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          ncData.TowerInchargeId,
          ncData.TowerInchargeName,
          ncData.ProjectID,
          ncData.ProjectName,
          ncData.PhaseId,
          ncData.PhaseName,
          ncData.TowerId,
          ncData.TowerName,
          ncData.FloorId,
          ncData.FloorName,
          ncData.FlatId,
          ncData.FlatNo,
          0, //ncData.MasterLocationId,
          ncData.MasterLocation,
          ncData.ContractorId,
          ncData.ContractorName,
          ncData.ActivityId,
          ncData.ActivityName,
          ncData.NCId,
          ncData.NCName,
          ncData.SeverityId,
          ncData.SeverityName,
          ncData.NatureOfOccurrenceId,
          ncData.NatureOfOccurrenceName,
          ncData.NCComments,
          DateHelper.ConvertToUserFormat(ncData.ClosureDate),
          ncData.ImagePath,
          ncData.ImagePath2,
          ncData.ImagePath3,
          ncData.RootCause,
          ncData.CorrectiveAction,
          ncData.PreventiveAction,
          ncData.ImagePathContractor,
          ncData.ImagePathContractor2,
          ncData.ImagePathContractor3,
          ncData.OnlineId,
          ncData.RejectionReason,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveOnlineNCForPMC(ncData) {
  //  check if already downloaded
  const previousData = await getNcList(`OnlineDataId = ${ncData.OnlineId} `);
  if (previousData.length > 0) {
    console.log(`Duplicate ${ncData.OnlineId} `);
    return new Promise((resolve, reject) => {
      resolve(true);
    });
  }

  // if (ncData.ImagePath != null && ncData.ImagePath.includes('ContentFiles')) {
  //     ncData.ImagePath = await ImageDownloader.DownloadFileFromURL(ncData.ImagePath);
  //     console.log('Downloaded NC Image : ', ncData.ImagePath);
  // }

  // if (ncData.ImagePathContractor != null && ncData.ImagePathContractor.includes('ContentFiles')) {
  //     ncData.ImagePathContractor = await ImageDownloader.DownloadFileFromURL(ncData.ImagePathContractor);
  //     console.log('Downloaded NC Image : ', ncData.ImagePathContractor);
  // }

  let sqlQuery = ` INSERT INTO NonCompliance (TowerInchargeId, TowerInchargeName, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, FloorId, FloorName, FlatId, FlatNo,
        MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, ActivityName, NCId, NCName,
        SeverityId, SeverityName, NatureOfOccurrenceId, NatureOfOccurrenceName, NCComments, ClosureDate, ImagePath, ImagePath2, ImagePath3,
        IsOnlineUploaded, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, ImagePathContractor2, ImagePathContractor3, IsDownloadedFromOnline, FinalStatus,
        OnlineDataId, ENTRY_TYPE, RejectionReason, ReFixed, InsertedOn) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?, 1, ?, ?, ?, ?, ?, ?, 1, -1, ?, '${Enums.NC_ENTRY_TYPE.DOWNLOADED_PMC}', '', 0, '${ncData.InsertedOn}')`;
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          ncData.TowerInchargeId,
          ncData.TowerInchargeName,
          ncData.ProjectID,
          ncData.ProjectName,
          ncData.PhaseId,
          ncData.PhaseName,
          ncData.TowerId,
          ncData.TowerName,
          ncData.FloorId,
          ncData.FloorName,
          ncData.FlatId,
          ncData.FlatNo,
          0, //ncData.MasterLocationId,
          ncData.MasterLocation,
          ncData.ContractorId,
          ncData.ContractorName,
          ncData.ActivityId,
          ncData.ActivityName,
          ncData.NCId,
          ncData.NCName,
          ncData.SeverityId,
          ncData.SeverityName,
          ncData.NatureOfOccurrenceId,
          ncData.NatureOfOccurrenceName,
          ncData.NCComments,
          DateHelper.ConvertToUserFormat(ncData.ClosureDate),
          ncData.ImagePath,
          ncData.ImagePath2,
          ncData.ImagePath3,
          ncData.RootCause,
          ncData.CorrectiveAction,
          ncData.PreventiveAction,
          ncData.ImagePathContractor,
          ncData.ImagePathContractor2,
          ncData.ImagePathContractor3,
          ncData.OnlineId,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export function updateContractorRemarks(ncData) {
  let sqlQuery = `UPDATE NonCompliance SET RootCause=?, CorrectiveAction=?, PreventiveAction=?, ImagePathContractor=?,
                    ImagePathContractor2=?, ImagePathContractor3=?, ReFixed=1 WHERE Id=${ncData.Id}`;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          ncData.RootCause,
          ncData.CorrectiveAction,
          ncData.PreventiveAction,
          ncData.ImagePathContractor,
          ncData.ImagePathContractor2,
          ncData.ImagePathContractor3,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export function updateQAApprovalStatus(ncId, isApproved) {
  let sqlQuery = `UPDATE NonCompliance SET IsQAApproved=? WHERE Id=${ncId}`;
  //console.log("Saving NC Approval ", ncId + " -> ", isApproved);
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [isApproved],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export function updateFinalStatus(
  status,
  rejectionReason,
  image1,
  image2,
  image3,
  id,
) {
  let sqlQuery = `UPDATE NonCompliance SET FinalStatus=?, RejectionReason=?, 
                    ApprovalImage=?, ApprovalImage2=?, ApprovalImage3=? WHERE Id=${id} `;
  status = status === 'APPROVE' ? 1 : 0;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [status, rejectionReason, image1, image2, image3],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export function deleteNC(Id) {
  let sqlQuery = `DELETE FROM NonCompliance WHERE Id=${Id}`;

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

  return promise;
}

export function getNcList(filters = '', orderBy = 'Id DESC') {
  let sqlQuery = ` SELECT * FROM NonCompliance `;
  if (filters.length > 0) {
    sqlQuery += ` WHERE ${filters} `;
  }
  if (orderBy.length > 0) {
    sqlQuery += ` ORDER BY ${orderBy} `;
  }

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [],
        (_, result) => {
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
              NCId: data.NCId,
              NCName: data.NCName,
              SeverityId: data.SeverityId,
              SeverityName: data.SeverityName,
              NatureOfOccurrenceId: data.NatureOfOccurrenceId,
              NatureOfOccurrenceName: data.NatureOfOccurrenceName,
              NCComments: data.NCComments,
              ClosureDate: data.ClosureDate,
              InsertedOn: data.ClosureDate,
              ImagePath: data.ImagePath,
              ImagePath2: data.ImagePath2,
              ImagePath3: data.ImagePath3,
              IsOnlineUploaded: data.IsOnlineUploaded,
              RootCause: data.RootCause,
              CorrectiveAction: data.CorrectiveAction,
              PreventiveAction: data.PreventiveAction,
              ImagePathContractor: data.ImagePathContractor,
              ImagePathContractor2: data.ImagePathContractor2,
              ImagePathContractor3: data.ImagePathContractor3,
              IsDownloadedFromOnline: data.IsDownloadedFromOnline,
              OnlineDataId: data.OnlineDataId,
              FinalStatus: data.FinalStatus,
              ApprovalImage: data.ApprovalImage,
              ApprovalImage2: data.ApprovalImage2,
              ApprovalImage3: data.ApprovalImage3,
              ENTRY_TYPE: data.ENTRY_TYPE,
              RejectionReason: data.RejectionReason,
              ReFixed: data.ReFixed,
              InsertedOn: data.InsertedOn,
              IsQAApproved: data.IsQAApproved,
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

/* PM Check Releted Functions */
export function savePMCheck_Master(pmCheckData) {
  let currentDate = DateHelper.GetCurrentDate();

  let sqlQuery = ` INSERT INTO PMCHECK_MASTER (SubmitLat, SubmitLong, UserWithinFence , Address,Distance, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
        FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
        ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, ReFixed) 
        VALUES (?,?,?,?,?,  ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', '-1', '0', '${Enums.PMCHECK_ENTRY_TYPE.OFFLINE_ENTRY}', '${currentDate}', ?, ?, ?, ?, -1) `;
  if (pmCheckData.Id > 0) {
    sqlQuery = `UPDATE PMCHECK_MASTER SET SubmitLat = ?, SubmitLong = ?, UserWithinFence  = ?, Address=?,Distance = ?, ProjectID=?, ProjectName=?, PhaseId=?, PhaseName=?, TowerId=?, TowerName=?, 
        FloorId=?, FloorName=?, FlatId=?, FlatNo=?, MasterLocationId=?, MasterLocation=?, ContractorId=?, ContractorName=?, 
        ActivityId=?, ActivityName=?, RejectionSolved=1, EntryDate='${currentDate}', RootCause=?, CorrectiveAction=?, 
        PreventiveAction=?, ImagePathContractor=? WHERE Id=${pmCheckData.Id}`;
  }
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          pmCheckData.SubmitLat,
          pmCheckData.SubmitLong,
          pmCheckData.UserWithinFence,
          pmCheckData.Address,
          pmCheckData.Distance,
          pmCheckData.ProjectID,
          pmCheckData.ProjectName,
          pmCheckData.PhaseId,
          pmCheckData.PhaseName,
          pmCheckData.TowerId,
          pmCheckData.TowerName,
          pmCheckData.FloorId,
          pmCheckData.FloorName,
          pmCheckData.FlatId,
          pmCheckData.FlatNo,
          '0', // auditData.MasterLocationId,
          pmCheckData.MasterLocation,
          pmCheckData.ContractorId,
          pmCheckData.ContractorName,
          pmCheckData.ActivityId,
          pmCheckData.ActivityName,
          pmCheckData.RootCause,
          pmCheckData.CorrectiveAction,
          pmCheckData.PreventiveAction,
          pmCheckData.ImagePathContractor,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function savePMCheck_Child(
  pmcheckData,
  masterId,
  clearImages = false,
) {
  // if (auditData.ImagePath1 != null && auditData.ImagePath1.includes('ContentFiles')) {
  //     auditData.ImagePath1 = await ImageDownloader.DownloadFileFromURL(auditData.ImagePath1);
  //     console.log('Downloaded Audit 1 : ', auditData.ImagePath1);
  // }

  // if (auditData.ImagePath2 != null && auditData.ImagePath2.includes('ContentFiles')) {
  //     auditData.ImagePath2 = await ImageDownloader.DownloadFileFromURL(auditData.ImagePath2);
  //     console.log('Downloaded Audit 2 : ', auditData.ImagePath2);
  // }

  // if (auditData.ImagePath3 != null && auditData.ImagePath3.includes('ContentFiles')) {
  //     auditData.ImagePath3 = await ImageDownloader.DownloadFileFromURL(auditData.ImagePath3);
  //     console.log('Downloaded Audit 3 : ', auditData.ImagePath3);
  // }

  if (clearImages) {
    pmcheckData.ImagePath1 = '';
    pmcheckData.ImagePath2 = '';
    pmcheckData.ImagePath3 = '';
  }

  let sqlQuery = ` INSERT INTO PMCHECK_Child (MasterId, ActivityId, GroupId, GroupName, ItemId, ItemName, Answer, Remarks,
            ImagePath1, ImagePath2, ImagePath3, PMCDescription) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) `;
  if (pmcheckData.Id > 0) {
    sqlQuery = `UPDATE PMCHECK_Child SET MasterId=?, ActivityId=?, GroupId=?, GroupName=?, ItemId=?, ItemName=?, 
            Answer=?, Remarks=?, ImagePath1=?, ImagePath2=?, ImagePath3=?, PMCDescription=? WHERE Id=${pmcheckData.Id}`;
  }
  promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          masterId,
          pmcheckData.ActivityId,
          pmcheckData.GroupId,
          pmcheckData.GroupName,
          pmcheckData.ItemId,
          pmcheckData.ItemName,
          pmcheckData.Answer,
          pmcheckData.Remarks,
          pmcheckData.ImagePath1,
          pmcheckData.ImagePath2,
          pmcheckData.ImagePath3,
          pmcheckData.PMCDescription,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

function getPMCheckList_Child(masterId) {
  let sqlQuery = ` SELECT * FROM PMCHECK_Child WHERE MasterId=${masterId} `;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [],
        (_, result) => {
          const dataList = [];
          for (let i = 0; i < result.rows.length; i++) {
            let data = result.rows.item(i);
            dataList.push({
              Id: data.Id,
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

export function getPMCheckList(filters = '', orderBy = 'Id DESC') {
  let sqlQuery = ` SELECT * FROM PMCHECK_MASTER `;
  if (filters.length > 0) {
    sqlQuery += ` WHERE ${filters} `;
  }
  if (orderBy.length > 0) {
    sqlQuery += ` ORDER BY ${orderBy} `;
  }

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
              RootCause: data.RootCause,
              CorrectiveAction: data.CorrectiveAction,
              PreventiveAction: data.PreventiveAction,
              ImagePathContractor: data.ImagePathContractor,
              IsRejected: data.IsRejected,
              OnlineDataId: data.OnlineDataId,
              RejectionSolved: data.RejectionSolved,
              EntryDate: data.EntryDate,
              ENTRY_TYPE: data.ENTRY_TYPE,
              ReFixed: data.ReFixed,
              CheckListData: [],
            });
          }

          for (let i = 0; i < dataList.length; i++) {
            let data = await getPMCheckList_Child(dataList[i].Id);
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

export function deletePMCheck(Id) {
  let sqlQuery = `DELETE FROM PMCHECK_MASTER WHERE Id=${Id}`;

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

  return promise;
}

/* CC Check Releted Functions */
export function saveCCCheck_Master(ccCheckData) {
  let currentDate = DateHelper.GetCurrentDate();

  let sqlQuery = ` INSERT INTO CCCHECK_MASTER (SubmitLat, SubmitLong, UserWithinFence , Address,Distance, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
        FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
        ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, ReFixed) 
        VALUES (?,?,?,?,?,  ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', '-1', '0', '${Enums.CCCHECK_ENTRY_TYPE.OFFLINE_ENTRY}', '${currentDate}', ?, ?, ?, ?, -1) `;
  if (ccCheckData.Id > 0) {
    sqlQuery = `UPDATE CCCHECK_MASTER SET SubmitLat = ?, SubmitLong = ?, UserWithinFence  = ?, Address=?,Distance = ?,  ProjectID=?, ProjectName=?, PhaseId=?, PhaseName=?, TowerId=?, TowerName=?, 
        FloorId=?, FloorName=?, FlatId=?, FlatNo=?, MasterLocationId=?, MasterLocation=?, ContractorId=?, ContractorName=?, 
        ActivityId=?, ActivityName=?, RejectionSolved=1, EntryDate='${currentDate}', RootCause=?, CorrectiveAction=?, 
        PreventiveAction=?, ImagePathContractor=? WHERE Id=${ccCheckData.Id}`;
  }
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          ccCheckData.SubmitLat,
          ccCheckData.SubmitLong,
          ccCheckData.UserWithinFence,
          ccCheckData.Address,
          ccCheckData.Distance,
          ccCheckData.ProjectID,
          ccCheckData.ProjectName,
          ccCheckData.PhaseId,
          ccCheckData.PhaseName,
          ccCheckData.TowerId,
          ccCheckData.TowerName,
          ccCheckData.FloorId,
          ccCheckData.FloorName,
          ccCheckData.FlatId,
          ccCheckData.FlatNo,
          '0', // auditData.MasterLocationId,
          ccCheckData.MasterLocation,
          ccCheckData.ContractorId,
          ccCheckData.ContractorName,
          ccCheckData.ActivityId,
          ccCheckData.ActivityName,
          ccCheckData.RootCause,
          ccCheckData.CorrectiveAction,
          ccCheckData.PreventiveAction,
          ccCheckData.ImagePathContractor,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveCCCheck_Child(
  cccheckData,
  masterId,
  clearImages = false,
) {
  // if (auditData.ImagePath1 != null && auditData.ImagePath1.includes('ContentFiles')) {
  //     auditData.ImagePath1 = await ImageDownloader.DownloadFileFromURL(auditData.ImagePath1);
  //     console.log('Downloaded Audit 1 : ', auditData.ImagePath1);
  // }

  // if (auditData.ImagePath2 != null && auditData.ImagePath2.includes('ContentFiles')) {
  //     auditData.ImagePath2 = await ImageDownloader.DownloadFileFromURL(auditData.ImagePath2);
  //     console.log('Downloaded Audit 2 : ', auditData.ImagePath2);
  // }

  // if (auditData.ImagePath3 != null && auditData.ImagePath3.includes('ContentFiles')) {
  //     auditData.ImagePath3 = await ImageDownloader.DownloadFileFromURL(auditData.ImagePath3);
  //     console.log('Downloaded Audit 3 : ', auditData.ImagePath3);
  // }

  if (clearImages) {
    cccheckData.ImagePath1 = '';
    cccheckData.ImagePath2 = '';
    cccheckData.ImagePath3 = '';
  }

  let sqlQuery = ` INSERT INTO CCCHECK_Child (MasterId, ActivityId, GroupId, GroupName, ItemId, ItemName, Answer, Remarks,
            ImagePath1, ImagePath2, ImagePath3, CCQHourCDescription) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) `;
  if (cccheckData.Id > 0) {
    sqlQuery = `UPDATE CCCHECK_Child SET MasterId=?, ActivityId=?, GroupId=?, GroupName=?, ItemId=?, ItemName=?, 
            Answer=?, Remarks=?, ImagePath1=?, ImagePath2=?, ImagePath3=?, CCQHourCDescription=? WHERE Id=${cccheckData.Id}`;
  }
  promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          masterId,
          cccheckData.ActivityId,
          cccheckData.GroupId,
          cccheckData.GroupName,
          cccheckData.ItemId,
          cccheckData.ItemName,
          cccheckData.Answer,
          cccheckData.Remarks,
          cccheckData.ImagePath1,
          cccheckData.ImagePath2,
          cccheckData.ImagePath3,
          cccheckData.CCQHourCDescription,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

function getCCCheckList_Child(masterId) {
  let sqlQuery = ` SELECT * FROM CCCHECK_Child WHERE MasterId=${masterId} `;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [],
        (_, result) => {
          const dataList = [];
          for (let i = 0; i < result.rows.length; i++) {
            let data = result.rows.item(i);
            dataList.push({
              Id: data.Id,
              MasterId: data.MasterId,
              ActivityId: data.ActivityId,
              GroupId: data.GroupId,
              GroupName: data.GroupName,
              ItemId: data.ItemId,
              ItemName: data.ItemName,
              Answer: data.Answer,
              Remarks: data.Remarks,
              CCQHourCDescription: data.CCQHourCDescription,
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

export function getCCCheckList(filters = '', orderBy = 'Id DESC') {
  let sqlQuery = ` SELECT * FROM CCCHECK_MASTER `;
  if (filters.length > 0) {
    sqlQuery += ` WHERE ${filters} `;
  }
  if (orderBy.length > 0) {
    sqlQuery += ` ORDER BY ${orderBy} `;
  }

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
              RootCause: data.RootCause,
              CorrectiveAction: data.CorrectiveAction,
              PreventiveAction: data.PreventiveAction,
              ImagePathContractor: data.ImagePathContractor,
              IsRejected: data.IsRejected,
              OnlineDataId: data.OnlineDataId,
              RejectionSolved: data.RejectionSolved,
              EntryDate: data.EntryDate,
              ENTRY_TYPE: data.ENTRY_TYPE,
              ReFixed: data.ReFixed,
              CheckListData: [],
            });
          }

          for (let i = 0; i < dataList.length; i++) {
            let data = await getCCCheckList_Child(dataList[i].Id);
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

export function deleteCCCheck(Id) {
  let sqlQuery = `DELETE FROM CCCHECK_MASTER WHERE Id=${Id}`;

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

  return promise;
}

//  PD Check Related function
export function savePDCheck_Master(ccCheckData) {
  let currentDate = DateHelper.GetCurrentDate();

  let sqlQuery = ` INSERT INTO PDCHECK_MASTER (SubmitLat, SubmitLong, UserWithinFence , Address,Distance,ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
        FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
        ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, ReFixed) 
        VALUES (?,?,?,?,?,  ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', '-1', '0', '${Enums.RHCHECK_ENTRY_TYPE.OFFLINE_ENTRY}', '${currentDate}', ?, ?, ?, ?, -1) `;
  if (ccCheckData.Id > 0) {
    sqlQuery = `UPDATE PDCHECK_MASTER SET SubmitLat = ?, SubmitLong = ?, UserWithinFence  = ?, Address=?,Distance = ?, ProjectID=?, ProjectName=?, PhaseId=?, PhaseName=?, TowerId=?, TowerName=?, 
        FloorId=?, FloorName=?, FlatId=?, FlatNo=?, MasterLocationId=?, MasterLocation=?, ContractorId=?, ContractorName=?, 
        ActivityId=?, ActivityName=?, RejectionSolved=1, EntryDate='${currentDate}', RootCause=?, CorrectiveAction=?, 
        PreventiveAction=?, ImagePathContractor=? WHERE Id=${ccCheckData.Id}`;
  }
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          ccCheckData.SubmitLat,
          ccCheckData.SubmitLong,
          ccCheckData.UserWithinFence,
          ccCheckData.Address,
          ccCheckData.Distance,
          ccCheckData.ProjectID,
          ccCheckData.ProjectName,
          ccCheckData.PhaseId,
          ccCheckData.PhaseName,
          ccCheckData.TowerId,
          ccCheckData.TowerName,
          ccCheckData.FloorId,
          ccCheckData.FloorName,
          ccCheckData.FlatId,
          ccCheckData.FlatNo,
          '0', // auditData.MasterLocationId,
          ccCheckData.MasterLocation,
          ccCheckData.ContractorId,
          ccCheckData.ContractorName,
          ccCheckData.ActivityId,
          ccCheckData.ActivityName,
          ccCheckData.RootCause,
          ccCheckData.CorrectiveAction,
          ccCheckData.PreventiveAction,
          ccCheckData.ImagePathContractor,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function savePDCheck_Child(
  pdcheckData,
  masterId,
  clearImages = false,
) {
  // if (auditData.ImagePath1 != null && auditData.ImagePath1.includes('ContentFiles')) {
  //     auditData.ImagePath1 = await ImageDownloader.DownloadFileFromURL(auditData.ImagePath1);
  //     console.log('Downloaded Audit 1 : ', auditData.ImagePath1);
  // }

  // if (auditData.ImagePath2 != null && auditData.ImagePath2.includes('ContentFiles')) {
  //     auditData.ImagePath2 = await ImageDownloader.DownloadFileFromURL(auditData.ImagePath2);
  //     console.log('Downloaded Audit 2 : ', auditData.ImagePath2);
  // }

  // if (auditData.ImagePath3 != null && auditData.ImagePath3.includes('ContentFiles')) {
  //     auditData.ImagePath3 = await ImageDownloader.DownloadFileFromURL(auditData.ImagePath3);
  //     console.log('Downloaded Audit 3 : ', auditData.ImagePath3);
  // }

  if (clearImages) {
    pdcheckData.ImagePath1 = '';
    pdcheckData.ImagePath2 = '';
    pdcheckData.ImagePath3 = '';
  }

  let sqlQuery = ` INSERT INTO PDCHECK_Child (MasterId, ActivityId, GroupId, GroupName, ItemId, ItemName, Answer, Remarks,
            ImagePath1, ImagePath2, ImagePath3, CCQHourCDescription) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) `;
  if (pdcheckData.Id > 0) {
    sqlQuery = `UPDATE PDCHECK_Child SET MasterId=?, ActivityId=?, GroupId=?, GroupName=?, ItemId=?, ItemName=?, 
            Answer=?, Remarks=?, ImagePath1=?, ImagePath2=?, ImagePath3=?, CCQHourCDescription=? WHERE Id=${pdcheckData.Id}`;
  }
  promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          masterId,
          pdcheckData.ActivityId,
          pdcheckData.GroupId,
          pdcheckData.GroupName,
          pdcheckData.ItemId,
          pdcheckData.ItemName,
          pdcheckData.Answer,
          pdcheckData.Remarks,
          pdcheckData.ImagePath1,
          pdcheckData.ImagePath2,
          pdcheckData.ImagePath3,
          pdcheckData.CCQHourCDescription,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

function getPDCheckList_Child(masterId) {
  let sqlQuery = ` SELECT * FROM PDCHECK_Child WHERE MasterId=${masterId} `;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [],
        (_, result) => {
          const dataList = [];
          for (let i = 0; i < result.rows.length; i++) {
            let data = result.rows.item(i);
            dataList.push({
              Id: data.Id,
              MasterId: data.MasterId,
              ActivityId: data.ActivityId,
              GroupId: data.GroupId,
              GroupName: data.GroupName,
              ItemId: data.ItemId,
              ItemName: data.ItemName,
              Answer: data.Answer,
              Remarks: data.Remarks,
              CCQHourCDescription: data.CCQHourCDescription,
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

export function getPDCheckList(filters = '', orderBy = 'Id DESC') {
  let sqlQuery = ` SELECT * FROM PDCHECK_MASTER `;
  if (filters.length > 0) {
    sqlQuery += ` WHERE ${filters} `;
  }
  if (orderBy.length > 0) {
    sqlQuery += ` ORDER BY ${orderBy} `;
  }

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
              RootCause: data.RootCause,
              CorrectiveAction: data.CorrectiveAction,
              PreventiveAction: data.PreventiveAction,
              ImagePathContractor: data.ImagePathContractor,
              IsRejected: data.IsRejected,
              OnlineDataId: data.OnlineDataId,
              RejectionSolved: data.RejectionSolved,
              EntryDate: data.EntryDate,
              ENTRY_TYPE: data.ENTRY_TYPE,
              ReFixed: data.ReFixed,
              CheckListData: [],
            });
          }

          for (let i = 0; i < dataList.length; i++) {
            let data = await getPDCheckList_Child(dataList[i].Id);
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

export function deletePDCheck(Id) {
  let sqlQuery = `DELETE FROM PDCHECK_MASTER WHERE Id=${Id}`;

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

  return promise;
}

//  RH Check Related function
export function saveRHCheck_Master(rhCheckData) {
  let currentDate = DateHelper.GetCurrentDate();

  let sqlQuery = ` INSERT INTO RHCHECK_MASTER (SubmitLat, SubmitLong, UserWithinFence , Address,Distance,  ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
        FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
        ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, ReFixed) 
        VALUES (?,?,?,?,?,  ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', '-1', '0', '${Enums.RHCHECK_ENTRY_TYPE.OFFLINE_ENTRY}', '${currentDate}', ?, ?, ?, ?, -1) `;
  if (rhCheckData.Id > 0) {
    sqlQuery = `UPDATE RHCHECK_MASTER SET  SubmitLat = ?, SubmitLong = ?, UserWithinFence  = ?, Address=?,Distance = ?, ProjectID=?, ProjectName=?, PhaseId=?, PhaseName=?, TowerId=?, TowerName=?, 
        FloorId=?, FloorName=?, FlatId=?, FlatNo=?, MasterLocationId=?, MasterLocation=?, ContractorId=?, ContractorName=?, 
        ActivityId=?, ActivityName=?, RejectionSolved=1, EntryDate='${currentDate}', RootCause=?, CorrectiveAction=?, 
        PreventiveAction=?, ImagePathContractor=? WHERE Id=${rhCheckData.Id}`;
  }
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          rhCheckData.SubmitLat,
          rhCheckData.SubmitLong,
          rhCheckData.UserWithinFence,
          rhCheckData.Address,
          rhCheckData.Distance,
          rhCheckData.ProjectID,
          rhCheckData.ProjectName,
          rhCheckData.PhaseId,
          rhCheckData.PhaseName,
          rhCheckData.TowerId,
          rhCheckData.TowerName,
          rhCheckData.FloorId,
          rhCheckData.FloorName,
          rhCheckData.FlatId,
          rhCheckData.FlatNo,
          '0', // auditData.MasterLocationId,
          rhCheckData.MasterLocation,
          rhCheckData.ContractorId,
          rhCheckData.ContractorName,
          rhCheckData.ActivityId,
          rhCheckData.ActivityName,
          rhCheckData.RootCause,
          rhCheckData.CorrectiveAction,
          rhCheckData.PreventiveAction,
          rhCheckData.ImagePathContractor,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveRHCheck_Child(
  rhcheckData,
  masterId,
  clearImages = false,
) {
  // if (auditData.ImagePath1 != null && auditData.ImagePath1.includes('ContentFiles')) {
  //     auditData.ImagePath1 = await ImageDownloader.DownloadFileFromURL(auditData.ImagePath1);
  //     console.log('Downloaded Audit 1 : ', auditData.ImagePath1);
  // }

  // if (auditData.ImagePath2 != null && auditData.ImagePath2.includes('ContentFiles')) {
  //     auditData.ImagePath2 = await ImageDownloader.DownloadFileFromURL(auditData.ImagePath2);
  //     console.log('Downloaded Audit 2 : ', auditData.ImagePath2);
  // }

  // if (auditData.ImagePath3 != null && auditData.ImagePath3.includes('ContentFiles')) {
  //     auditData.ImagePath3 = await ImageDownloader.DownloadFileFromURL(auditData.ImagePath3);
  //     console.log('Downloaded Audit 3 : ', auditData.ImagePath3);
  // }

  if (clearImages) {
    rhcheckData.ImagePath1 = '';
    rhcheckData.ImagePath2 = '';
    rhcheckData.ImagePath3 = '';
  }

  let sqlQuery = ` INSERT INTO RHCHECK_Child (MasterId, ActivityId, GroupId, GroupName, ItemId, ItemName, Answer, Remarks,
            ImagePath1, ImagePath2, ImagePath3, CCQHourCDescription) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) `;
  if (rhcheckData.Id > 0) {
    sqlQuery = `UPDATE RHCHECK_Child SET MasterId=?, ActivityId=?, GroupId=?, GroupName=?, ItemId=?, ItemName=?, 
            Answer=?, Remarks=?, ImagePath1=?, ImagePath2=?, ImagePath3=?, CCQHourCDescription=? WHERE Id=${rhcheckData.Id}`;
  }
  promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          masterId,
          rhcheckData.ActivityId,
          rhcheckData.GroupId,
          rhcheckData.GroupName,
          rhcheckData.ItemId,
          rhcheckData.ItemName,
          rhcheckData.Answer,
          rhcheckData.Remarks,
          rhcheckData.ImagePath1,
          rhcheckData.ImagePath2,
          rhcheckData.ImagePath3,
          rhcheckData.CCQHourCDescription,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

function getRHCheckList_Child(masterId) {
  let sqlQuery = ` SELECT * FROM RHCHECK_Child WHERE MasterId=${masterId} `;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [],
        (_, result) => {
          const dataList = [];
          for (let i = 0; i < result.rows.length; i++) {
            let data = result.rows.item(i);
            dataList.push({
              Id: data.Id,
              MasterId: data.MasterId,
              ActivityId: data.ActivityId,
              GroupId: data.GroupId,
              GroupName: data.GroupName,
              ItemId: data.ItemId,
              ItemName: data.ItemName,
              Answer: data.Answer,
              Remarks: data.Remarks,
              CCQHourCDescription: data.CCQHourCDescription,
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

export function getRHCheckList(filters = '', orderBy = 'Id DESC') {
  let sqlQuery = ` SELECT * FROM RHCHECK_MASTER `;
  if (filters.length > 0) {
    sqlQuery += ` WHERE ${filters} `;
  }
  if (orderBy.length > 0) {
    sqlQuery += ` ORDER BY ${orderBy} `;
  }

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
              RootCause: data.RootCause,
              CorrectiveAction: data.CorrectiveAction,
              PreventiveAction: data.PreventiveAction,
              ImagePathContractor: data.ImagePathContractor,
              IsRejected: data.IsRejected,
              OnlineDataId: data.OnlineDataId,
              RejectionSolved: data.RejectionSolved,
              EntryDate: data.EntryDate,
              ENTRY_TYPE: data.ENTRY_TYPE,
              ReFixed: data.ReFixed,
              CheckListData: [],
            });
          }

          for (let i = 0; i < dataList.length; i++) {
            let data = await getRHCheckList_Child(dataList[i].Id);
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

export function deleteRHCheck(Id) {
  let sqlQuery = `DELETE FROM RHCHECK_MASTER WHERE Id=${Id}`;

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

  return promise;
}

//  ZCEO Check Related function

export function saveZCEOCheck_Master(zceoCheckData) {
  let currentDate = DateHelper.GetCurrentDate();

  let sqlQuery = ` INSERT INTO ZCEOCHECK_MASTER (SubmitLat, SubmitLong, UserWithinFence , Address,Distance, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
        FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
        ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, ReFixed) 
        VALUES (?,?,?,?,?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', '-1', '0', '${Enums.ZCEOCHECK_ENTRY_TYPE.OFFLINE_ENTRY}', '${currentDate}', ?, ?, ?, ?, -1) `;
  if (zceoCheckData.Id > 0) {
    sqlQuery = `UPDATE ZCEOCHECK_MASTER SET SubmitLat = ?, SubmitLong = ?, UserWithinFence  = ?, Address=?,Distance = ?,  ProjectID=?, ProjectName=?, PhaseId=?, PhaseName=?, TowerId=?, TowerName=?, 
        FloorId=?, FloorName=?, FlatId=?, FlatNo=?, MasterLocationId=?, MasterLocation=?, ContractorId=?, ContractorName=?, 
        ActivityId=?, ActivityName=?, RejectionSolved=1, EntryDate='${currentDate}', RootCause=?, CorrectiveAction=?, 
        PreventiveAction=?, ImagePathContractor=? WHERE Id=${zceoCheckData.Id}`;
  }
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          zceoCheckData.SubmitLat,
          zceoCheckData.SubmitLong,
          zceoCheckData.UserWithinFence,
          zceoCheckData.Address,
          zceoCheckData.Distance,
          zceoCheckData.ProjectID,
          zceoCheckData.ProjectName,
          zceoCheckData.PhaseId,
          zceoCheckData.PhaseName,
          zceoCheckData.TowerId,
          zceoCheckData.TowerName,
          zceoCheckData.FloorId,
          zceoCheckData.FloorName,
          zceoCheckData.FlatId,
          zceoCheckData.FlatNo,
          '0', // auditData.MasterLocationId,
          zceoCheckData.MasterLocation,
          zceoCheckData.ContractorId,
          zceoCheckData.ContractorName,
          zceoCheckData.ActivityId,
          zceoCheckData.ActivityName,
          zceoCheckData.RootCause,
          zceoCheckData.CorrectiveAction,
          zceoCheckData.PreventiveAction,
          zceoCheckData.ImagePathContractor,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveZCEOCheck_Child(
  zceocheckData,
  masterId,
  clearImages = false,
) {
  // if (auditData.ImagePath1 != null && auditData.ImagePath1.includes('ContentFiles')) {
  //     auditData.ImagePath1 = await ImageDownloader.DownloadFileFromURL(auditData.ImagePath1);
  //     console.log('Downloaded Audit 1 : ', auditData.ImagePath1);
  // }

  // if (auditData.ImagePath2 != null && auditData.ImagePath2.includes('ContentFiles')) {
  //     auditData.ImagePath2 = await ImageDownloader.DownloadFileFromURL(auditData.ImagePath2);
  //     console.log('Downloaded Audit 2 : ', auditData.ImagePath2);
  // }

  // if (auditData.ImagePath3 != null && auditData.ImagePath3.includes('ContentFiles')) {
  //     auditData.ImagePath3 = await ImageDownloader.DownloadFileFromURL(auditData.ImagePath3);
  //     console.log('Downloaded Audit 3 : ', auditData.ImagePath3);
  // }

  if (clearImages) {
    zceocheckData.ImagePath1 = '';
    zceocheckData.ImagePath2 = '';
    zceocheckData.ImagePath3 = '';
  }

  let sqlQuery = ` INSERT INTO ZCEOCHECK_Child (MasterId, ActivityId, GroupId, GroupName, ItemId, ItemName, Answer, Remarks,
            ImagePath1, ImagePath2, ImagePath3, CCQHourCDescription) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) `;
  if (zceocheckData.Id > 0) {
    sqlQuery = `UPDATE ZCEOCHECK_Child SET MasterId=?, ActivityId=?, GroupId=?, GroupName=?, ItemId=?, ItemName=?, 
            Answer=?, Remarks=?, ImagePath1=?, ImagePath2=?, ImagePath3=?, CCQHourCDescription=? WHERE Id=${zceocheckData.Id}`;
  }
  promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          masterId,
          zceocheckData.ActivityId,
          zceocheckData.GroupId,
          zceocheckData.GroupName,
          zceocheckData.ItemId,
          zceocheckData.ItemName,
          zceocheckData.Answer,
          zceocheckData.Remarks,
          zceocheckData.ImagePath1,
          zceocheckData.ImagePath2,
          zceocheckData.ImagePath3,
          zceocheckData.CCQHourCDescription,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

function getZCEOCheckList_Child(masterId) {
  let sqlQuery = ` SELECT * FROM ZCEOCHECK_Child WHERE MasterId=${masterId} `;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [],
        (_, result) => {
          const dataList = [];
          for (let i = 0; i < result.rows.length; i++) {
            let data = result.rows.item(i);
            dataList.push({
              Id: data.Id,
              MasterId: data.MasterId,
              ActivityId: data.ActivityId,
              GroupId: data.GroupId,
              GroupName: data.GroupName,
              ItemId: data.ItemId,
              ItemName: data.ItemName,
              Answer: data.Answer,
              Remarks: data.Remarks,
              CCQHourCDescription: data.CCQHourCDescription,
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

export function getZCEOCheckList(filters = '', orderBy = 'Id DESC') {
  let sqlQuery = ` SELECT * FROM ZCEOCHECK_MASTER `;
  if (filters.length > 0) {
    sqlQuery += ` WHERE ${filters} `;
  }
  if (orderBy.length > 0) {
    sqlQuery += ` ORDER BY ${orderBy} `;
  }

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
              RootCause: data.RootCause,
              CorrectiveAction: data.CorrectiveAction,
              PreventiveAction: data.PreventiveAction,
              ImagePathContractor: data.ImagePathContractor,
              IsRejected: data.IsRejected,
              OnlineDataId: data.OnlineDataId,
              RejectionSolved: data.RejectionSolved,
              EntryDate: data.EntryDate,
              ENTRY_TYPE: data.ENTRY_TYPE,
              ReFixed: data.ReFixed,
              CheckListData: [],
            });
          }

          for (let i = 0; i < dataList.length; i++) {
            let data = await getZCEOCheckList_Child(dataList[i].Id);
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

export function deleteZCEOCheck(Id) {
  let sqlQuery = `DELETE FROM ZCEOCHECK_MASTER WHERE Id=${Id}`;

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

  return promise;
}

/* OH Check Releted Functions */
export function saveOHCheck_Master(ohCheckData) {
  let currentDate = DateHelper.GetCurrentDate();

  let sqlQuery = ` INSERT INTO OHCHECK_MASTER (SubmitLat, SubmitLong, UserWithinFence , Address,Distance, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
        FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
        ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, ReFixed) 
        VALUES (?,?,?,?,?,  ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', '-1', '0', '${Enums.OHCHECK_ENTRY_TYPE.OFFLINE_ENTRY}', '${currentDate}', ?, ?, ?, ?, -1) `;
  if (ohCheckData.Id > 0) {
    sqlQuery = `UPDATE OHCHECK_MASTER SET SubmitLat = ?, SubmitLong = ?, UserWithinFence  = ?, Address=?,Distance = ?,  ProjectID=?, ProjectName=?, PhaseId=?, PhaseName=?, TowerId=?, TowerName=?, 
        FloorId=?, FloorName=?, FlatId=?, FlatNo=?, MasterLocationId=?, MasterLocation=?, ContractorId=?, ContractorName=?, 
        ActivityId=?, ActivityName=?, RejectionSolved=1, EntryDate='${currentDate}', RootCause=?, CorrectiveAction=?, 
        PreventiveAction=?, ImagePathContractor=? WHERE Id=${ohCheckData.Id}`;
  }
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          ohCheckData.SubmitLat,
          ohCheckData.SubmitLong,
          ohCheckData.UserWithinFence,
          ohCheckData.Address,
          ohCheckData.Distance,
          ohCheckData.ProjectID,
          ohCheckData.ProjectName,
          ohCheckData.PhaseId,
          ohCheckData.PhaseName,
          ohCheckData.TowerId,
          ohCheckData.TowerName,
          ohCheckData.FloorId,
          ohCheckData.FloorName,
          ohCheckData.FlatId,
          ohCheckData.FlatNo,
          '0', // auditData.MasterLocationId,
          ohCheckData.MasterLocation,
          ohCheckData.ContractorId,
          ohCheckData.ContractorName,
          ohCheckData.ActivityId,
          ohCheckData.ActivityName,
          ohCheckData.RootCause,
          ohCheckData.CorrectiveAction,
          ohCheckData.PreventiveAction,
          ohCheckData.ImagePathContractor,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveOHCheck_Child(
  ohcheckData,
  masterId,
  clearImages = false,
) {
  if (clearImages) {
    ohcheckData.ImagePath1 = '';
    ohcheckData.ImagePath2 = '';
    ohcheckData.ImagePath3 = '';
  }

  let sqlQuery = ` INSERT INTO OHCHECK_Child (MasterId, ActivityId, GroupId, GroupName, ItemId, ItemName, Answer, Remarks,
            ImagePath1, ImagePath2, ImagePath3, PMCDescription) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) `;
  if (ohcheckData.Id > 0) {
    sqlQuery = `UPDATE OHCHECK_Child SET MasterId=?, ActivityId=?, GroupId=?, GroupName=?, ItemId=?, ItemName=?, 
            Answer=?, Remarks=?, ImagePath1=?, ImagePath2=?, ImagePath3=?, PMCDescription=? WHERE Id=${ohcheckData.Id}`;
  }
  promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          masterId,
          ohcheckData.ActivityId,
          ohcheckData.GroupId,
          ohcheckData.GroupName,
          ohcheckData.ItemId,
          ohcheckData.ItemName,
          ohcheckData.Answer,
          ohcheckData.Remarks,
          ohcheckData.ImagePath1,
          ohcheckData.ImagePath2,
          ohcheckData.ImagePath3,
          ohcheckData.PMCDescription,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

function getOHCheckList_Child(masterId) {
  let sqlQuery = ` SELECT * FROM OHCHECK_Child WHERE MasterId=${masterId} `;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [],
        (_, result) => {
          const dataList = [];
          for (let i = 0; i < result.rows.length; i++) {
            let data = result.rows.item(i);
            dataList.push({
              Id: data.Id,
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

export function getOHCheckList(filters = '', orderBy = 'Id DESC') {
  let sqlQuery = ` SELECT * FROM OHCHECK_MASTER `;
  if (filters.length > 0) {
    sqlQuery += ` WHERE ${filters} `;
  }
  if (orderBy.length > 0) {
    sqlQuery += ` ORDER BY ${orderBy} `;
  }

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
              RootCause: data.RootCause,
              CorrectiveAction: data.CorrectiveAction,
              PreventiveAction: data.PreventiveAction,
              ImagePathContractor: data.ImagePathContractor,
              IsRejected: data.IsRejected,
              OnlineDataId: data.OnlineDataId,
              RejectionSolved: data.RejectionSolved,
              EntryDate: data.EntryDate,
              ENTRY_TYPE: data.ENTRY_TYPE,
              ReFixed: data.ReFixed,
              CheckListData: [],
            });
          }

          for (let i = 0; i < dataList.length; i++) {
            let data = await getOHCheckList_Child(dataList[i].Id);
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

export function deleteOHCheck(Id) {
  let sqlQuery = `DELETE FROM OHCHECK_MASTER WHERE Id=${Id}`;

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

  return promise;
}

/* CH Check Releted Functions */
export function saveCHCheck_Master(chCheckData) {
  let currentDate = DateHelper.GetCurrentDate();

  let sqlQuery = ` INSERT INTO CHCHECK_MASTER (SubmitLat, SubmitLong, UserWithinFence , Address,Distance,  ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
        FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
        ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, ReFixed) 
        VALUES (?,?,?,?,?,  ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', '-1', '0', '${Enums.CHCHECK_ENTRY_TYPE.OFFLINE_ENTRY}', '${currentDate}', ?, ?, ?, ?, -1) `;
  if (chCheckData.Id > 0) {
    sqlQuery = `UPDATE CHCHECK_MASTER SET SubmitLat = ?, SubmitLong = ?, UserWithinFence  = ?, Address=?,Distance = ?, ProjectID=?, ProjectName=?, PhaseId=?, PhaseName=?, TowerId=?, TowerName=?, 
        FloorId=?, FloorName=?, FlatId=?, FlatNo=?, MasterLocationId=?, MasterLocation=?, ContractorId=?, ContractorName=?, 
        ActivityId=?, ActivityName=?, RejectionSolved=1, EntryDate='${currentDate}', RootCause=?, CorrectiveAction=?, 
        PreventiveAction=?, ImagePathContractor=? WHERE Id=${chCheckData.Id}`;
  }
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          chCheckData.SubmitLat,
          chCheckData.SubmitLong,
          chCheckData.UserWithinFence,
          chCheckData.Address,
          chCheckData.Distance,
          chCheckData.ProjectID,
          chCheckData.ProjectName,
          chCheckData.PhaseId,
          chCheckData.PhaseName,
          chCheckData.TowerId,
          chCheckData.TowerName,
          chCheckData.FloorId,
          chCheckData.FloorName,
          chCheckData.FlatId,
          chCheckData.FlatNo,
          '0', // auditData.MasterLocationId,
          chCheckData.MasterLocation,
          chCheckData.ContractorId,
          chCheckData.ContractorName,
          chCheckData.ActivityId,
          chCheckData.ActivityName,
          chCheckData.RootCause,
          chCheckData.CorrectiveAction,
          chCheckData.PreventiveAction,
          chCheckData.ImagePathContractor,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveCHCheck_Child(
  chCheckData,
  masterId,
  clearImages = false,
) {
  if (clearImages) {
    chCheckData.ImagePath1 = '';
    chCheckData.ImagePath2 = '';
    chCheckData.ImagePath3 = '';
  }

  let sqlQuery = ` INSERT INTO CHCHECK_Child (MasterId, ActivityId, GroupId, GroupName, ItemId, ItemName, Answer, Remarks,
            ImagePath1, ImagePath2, ImagePath3, PMCDescription) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) `;
  if (chCheckData.Id > 0) {
    sqlQuery = `UPDATE CHCHECK_Child SET MasterId=?, ActivityId=?, GroupId=?, GroupName=?, ItemId=?, ItemName=?, 
            Answer=?, Remarks=?, ImagePath1=?, ImagePath2=?, ImagePath3=?, PMCDescription=? WHERE Id=${chCheckData.Id}`;
  }
  promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          masterId,
          chCheckData.ActivityId,
          chCheckData.GroupId,
          chCheckData.GroupName,
          chCheckData.ItemId,
          chCheckData.ItemName,
          chCheckData.Answer,
          chCheckData.Remarks,
          chCheckData.ImagePath1,
          chCheckData.ImagePath2,
          chCheckData.ImagePath3,
          chCheckData.PMCDescription,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

function getCHCheckList_Child(masterId) {
  let sqlQuery = ` SELECT * FROM CHCHECK_Child WHERE MasterId=${masterId} `;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [],
        (_, result) => {
          const dataList = [];
          for (let i = 0; i < result.rows.length; i++) {
            let data = result.rows.item(i);
            dataList.push({
              Id: data.Id,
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

export function getCHCheckList(filters = '', orderBy = 'Id DESC') {
  let sqlQuery = ` SELECT * FROM CHCHECK_MASTER `;
  if (filters.length > 0) {
    sqlQuery += ` WHERE ${filters} `;
  }
  if (orderBy.length > 0) {
    sqlQuery += ` ORDER BY ${orderBy} `;
  }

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
              RootCause: data.RootCause,
              CorrectiveAction: data.CorrectiveAction,
              PreventiveAction: data.PreventiveAction,
              ImagePathContractor: data.ImagePathContractor,
              IsRejected: data.IsRejected,
              OnlineDataId: data.OnlineDataId,
              RejectionSolved: data.RejectionSolved,
              EntryDate: data.EntryDate,
              ENTRY_TYPE: data.ENTRY_TYPE,
              ReFixed: data.ReFixed,
              CheckListData: [],
            });
          }

          for (let i = 0; i < dataList.length; i++) {
            let data = await getCHCheckList_Child(dataList[i].Id);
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

export function deleteCHCheck(Id) {
  let sqlQuery = `DELETE FROM CHCHECK_MASTER WHERE Id=${Id}`;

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

  return promise;
}

/* PM Check Failed Related Functions */

export async function saveOnlinePmcheckFailedDataForContractor(
  pmcheckFailedData,
) {
  //  check if already downloaded
  const previousData = await getPmcheckFailedList(
    `OnlineDataId = ${pmcheckFailedData.OnlineId} `,
  );
  if (previousData.length > 0) {
    console.log(`Duplicate ${pmcheckFailedData.OnlineId} `);
    return new Promise((resolve, reject) => {
      resolve(true);
    });
  }

  // if (pmcheckFailedData.ImagePath != null && pmcheckFailedData.ImagePath.includes('ContentFiles')) {
  //     pmcheckFailedData.ImagePath = await ImageDownloader.DownloadFileFromURL(pmcheckFailedData.ImagePath);
  //     console.log('Downloaded NC Image : ', pmcheckFailedData.ImagePath);
  // }

  let sqlQuery = ` INSERT INTO PMCHECK_FAILED (TowerInchargeId, TowerInchargeName, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, FloorId, FloorName, FlatId, FlatNo,
        MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, ActivityName, NCId, NCName,
        SeverityId, SeverityName, NatureOfOccurrenceId, NatureOfOccurrenceName, NCComments, ClosureDate, ImagePath, ImagePath2, ImagePath3,
        IsOnlineUploaded, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, IsDownloadedFromOnline, FinalStatus,
        OnlineDataId, ENTRY_TYPE, RejectionReason, ReFixed, InsertedOn, ItemName, Category) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, '', '', '', '', 1, -1, ?, '${Enums.PMCHECKFAIL_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}', '', 0, '${pmcheckFailedData.InsertedOn}', ?, ?)`;
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          pmcheckFailedData.TowerInchargeId,
          pmcheckFailedData.TowerInchargeName,
          pmcheckFailedData.ProjectID,
          pmcheckFailedData.ProjectName,
          pmcheckFailedData.PhaseId,
          pmcheckFailedData.PhaseName,
          pmcheckFailedData.TowerId,
          pmcheckFailedData.TowerName,
          pmcheckFailedData.FloorId,
          pmcheckFailedData.FloorName,
          pmcheckFailedData.FlatId,
          pmcheckFailedData.FlatNo,
          0, //pmcheckFailedData.MasterLocationId,
          pmcheckFailedData.MasterLocation,
          pmcheckFailedData.ContractorId,
          pmcheckFailedData.ContractorName,
          pmcheckFailedData.ActivityId,
          pmcheckFailedData.ActivityName,
          pmcheckFailedData.NCId,
          pmcheckFailedData.NCName,
          pmcheckFailedData.SeverityId,
          pmcheckFailedData.SeverityName,
          pmcheckFailedData.NatureOfOccurrenceId,
          pmcheckFailedData.NatureOfOccurrenceName,
          pmcheckFailedData.NCComments,
          DateHelper.ConvertToUserFormat(pmcheckFailedData.ClosureDate),
          pmcheckFailedData.ImagePath,
          pmcheckFailedData.ImagePath2,
          pmcheckFailedData.ImagePath3,
          pmcheckFailedData.OnlineId,
          pmcheckFailedData.ItemName,
          pmcheckFailedData.Category,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveRejectedPmcheckFailedForContractor(
  pmcheckFailedData,
) {
  //  check if already downloaded
  const previousData = await getPmcheckFailedList(
    `OnlineDataId = ${pmcheckFailedData.OnlineId} `,
  );
  if (previousData.length > 0) {
    console.log(`Duplicate ${pmcheckFailedData.OnlineId} `);
    return new Promise((resolve, reject) => {
      resolve(true);
    });
  }

  // if (pmcheckFailedData.ImagePath != null && pmcheckFailedData.ImagePath.includes('ContentFiles')) {
  //     pmcheckFailedData.ImagePath = await ImageDownloader.DownloadFileFromURL(pmcheckFailedData.ImagePath);
  //     console.log('Downloaded NC Image : ', pmcheckFailedData.ImagePath);
  // }

  // if (pmcheckFailedData.ImagePathContractor != null && pmcheckFailedData.ImagePathContractor.includes('ContentFiles')) {
  //     pmcheckFailedData.ImagePathContractor = await ImageDownloader.DownloadFileFromURL(pmcheckFailedData.ImagePathContractor);
  //     console.log('Downloaded NC Image : ', pmcheckFailedData.ImagePathContractor);
  // }

  let sqlQuery = ` INSERT INTO PMCHECK_FAILED (TowerInchargeId, TowerInchargeName, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, FloorId, FloorName, FlatId, FlatNo,
        MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, ActivityName, NCId, NCName,
        SeverityId, SeverityName, NatureOfOccurrenceId, NatureOfOccurrenceName, NCComments, ClosureDate, ImagePath, ImagePath2, ImagePath3,
        IsOnlineUploaded, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, ImagePathContractor2, ImagePathContractor3, IsDownloadedFromOnline, FinalStatus,
        OnlineDataId, ENTRY_TYPE, RejectionReason, ReFixed, InsertedOn, ItemName, Category) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?, ?, ?, 1, -1, ?, '${Enums.PMCHECKFAIL_ENTRY_TYPE.REJECTED_CONTRACTOR}', ?, 0, '${pmcheckFailedData.InsertedOn}', ?, ?)`;
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          pmcheckFailedData.TowerInchargeId,
          pmcheckFailedData.TowerInchargeName,
          pmcheckFailedData.ProjectID,
          pmcheckFailedData.ProjectName,
          pmcheckFailedData.PhaseId,
          pmcheckFailedData.PhaseName,
          pmcheckFailedData.TowerId,
          pmcheckFailedData.TowerName,
          pmcheckFailedData.FloorId,
          pmcheckFailedData.FloorName,
          pmcheckFailedData.FlatId,
          pmcheckFailedData.FlatNo,
          0, //pmcheckFailedData.MasterLocationId,
          pmcheckFailedData.MasterLocation,
          pmcheckFailedData.ContractorId,
          pmcheckFailedData.ContractorName,
          pmcheckFailedData.ActivityId,
          pmcheckFailedData.ActivityName,
          pmcheckFailedData.NCId,
          pmcheckFailedData.NCName,
          pmcheckFailedData.SeverityId,
          pmcheckFailedData.SeverityName,
          pmcheckFailedData.NatureOfOccurrenceId,
          pmcheckFailedData.NatureOfOccurrenceName,
          pmcheckFailedData.NCComments,
          DateHelper.ConvertToUserFormat(pmcheckFailedData.ClosureDate),
          pmcheckFailedData.ImagePath,
          pmcheckFailedData.ImagePath2,
          pmcheckFailedData.ImagePath3,
          pmcheckFailedData.RootCause,
          pmcheckFailedData.CorrectiveAction,
          pmcheckFailedData.PreventiveAction,
          pmcheckFailedData.ImagePathContractor,
          pmcheckFailedData.ImagePathContractor2,
          pmcheckFailedData.ImagePathContractor3,
          pmcheckFailedData.OnlineId,
          pmcheckFailedData.RejectionReason,
          pmcheckFailedData.ItemName,
          pmcheckFailedData.Category,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveOnlinePmcheckFailedForPMC(pmcheckFailedData) {
  //  check if already downloaded
  const previousData = await getPmcheckFailedList(
    `OnlineDataId = ${pmcheckFailedData.OnlineId} `,
  );
  if (previousData.length > 0) {
    console.log(`Duplicate ${pmcheckFailedData.OnlineId} `);
    return new Promise((resolve, reject) => {
      resolve(true);
    });
  }

  // if (pmcheckFailedData.ImagePath != null && pmcheckFailedData.ImagePath.includes('ContentFiles')) {
  //     pmcheckFailedData.ImagePath = await ImageDownloader.DownloadFileFromURL(pmcheckFailedData.ImagePath);
  //     console.log('Downloaded NC Image : ', pmcheckFailedData.ImagePath);
  // }

  // if (pmcheckFailedData.ImagePathContractor != null && pmcheckFailedData.ImagePathContractor.includes('ContentFiles')) {
  //     pmcheckFailedData.ImagePathContractor = await ImageDownloader.DownloadFileFromURL(pmcheckFailedData.ImagePathContractor);
  //     console.log('Downloaded NC Image : ', pmcheckFailedData.ImagePathContractor);
  // }

  let sqlQuery = ` INSERT INTO PMCHECK_FAILED (TowerInchargeId, TowerInchargeName, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, FloorId, FloorName, FlatId, FlatNo,
        MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, ActivityName, NCId, NCName,
        SeverityId, SeverityName, NatureOfOccurrenceId, NatureOfOccurrenceName, NCComments, ClosureDate, ImagePath, ImagePath2, ImagePath3,
        IsOnlineUploaded, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, ImagePathContractor2, ImagePathContractor3, IsDownloadedFromOnline, FinalStatus,
        OnlineDataId, ENTRY_TYPE, RejectionReason, ReFixed, InsertedOn, ItemName, Category) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?, 1, ?, ?, ?, ?, ?, ?, 1, -1, ?, '${Enums.PMCHECKFAIL_ENTRY_TYPE.DOWNLOADED_PMC}', '', 0, '${pmcheckFailedData.InsertedOn}', ?, ?)`;
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          pmcheckFailedData.TowerInchargeId,
          pmcheckFailedData.TowerInchargeName,
          pmcheckFailedData.ProjectID,
          pmcheckFailedData.ProjectName,
          pmcheckFailedData.PhaseId,
          pmcheckFailedData.PhaseName,
          pmcheckFailedData.TowerId,
          pmcheckFailedData.TowerName,
          pmcheckFailedData.FloorId,
          pmcheckFailedData.FloorName,
          pmcheckFailedData.FlatId,
          pmcheckFailedData.FlatNo,
          0, //pmcheckFailedData.MasterLocationId,
          pmcheckFailedData.MasterLocation,
          pmcheckFailedData.ContractorId,
          pmcheckFailedData.ContractorName,
          pmcheckFailedData.ActivityId,
          pmcheckFailedData.ActivityName,
          pmcheckFailedData.NCId,
          pmcheckFailedData.NCName,
          pmcheckFailedData.SeverityId,
          pmcheckFailedData.SeverityName,
          pmcheckFailedData.NatureOfOccurrenceId,
          pmcheckFailedData.NatureOfOccurrenceName,
          pmcheckFailedData.NCComments,
          DateHelper.ConvertToUserFormat(pmcheckFailedData.ClosureDate),
          pmcheckFailedData.ImagePath,
          pmcheckFailedData.ImagePath2,
          pmcheckFailedData.ImagePath3,
          pmcheckFailedData.RootCause,
          pmcheckFailedData.CorrectiveAction,
          pmcheckFailedData.PreventiveAction,
          pmcheckFailedData.ImagePathContractor,
          pmcheckFailedData.ImagePathContractor2,
          pmcheckFailedData.ImagePathContractor3,
          pmcheckFailedData.OnlineId,
          pmcheckFailedData.ItemName,
          pmcheckFailedData.Category,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export function updatePmcheckFailedContractorRemarks(pmcheckFailedData) {
  let sqlQuery = `UPDATE PMCHECK_FAILED SET RootCause=?, CorrectiveAction=?, PreventiveAction=?, ImagePathContractor=?,
                    ImagePathContractor2=?, ImagePathContractor3=?, ReFixed=1 WHERE Id=${pmcheckFailedData.Id}`;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          pmcheckFailedData.RootCause,
          pmcheckFailedData.CorrectiveAction,
          pmcheckFailedData.PreventiveAction,
          pmcheckFailedData.ImagePathContractor,
          pmcheckFailedData.ImagePathContractor2,
          pmcheckFailedData.ImagePathContractor3,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export function updatePmcheckFailedFinalStatus(
  status,
  rejectionReason,
  image1,
  image2,
  image3,
  id,
) {
  let sqlQuery = `UPDATE PMCHECK_FAILED SET FinalStatus=?, RejectionReason=?, 
                    ApprovalImage=?, ApprovalImage2=?, ApprovalImage3=? WHERE Id=${id} `;
  status = status === 'APPROVE' ? 1 : 0;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [status, rejectionReason, image1, image2, image3],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export function deletePmcheckFailed(Id) {
  let sqlQuery = `DELETE FROM PMCHECK_FAILED WHERE Id=${Id}`;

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

  return promise;
}

export function getPmcheckFailedList(filters = '', orderBy = 'Id DESC') {
  let sqlQuery = ` SELECT * FROM PMCHECK_FAILED `;
  if (filters.length > 0) {
    sqlQuery += ` WHERE ${filters} `;
  }
  if (orderBy.length > 0) {
    sqlQuery += ` ORDER BY ${orderBy} `;
  }

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [],
        (_, result) => {
          const dataList = [];
          for (let i = 0; i < result.rows.length; i++) {
            let data = result.rows.item(i);
            dataList.push({
              Id: data.Id,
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
              NCId: data.NCId,
              NCName: data.NCName,
              SeverityId: data.SeverityId,
              SeverityName: data.SeverityName,
              NatureOfOccurrenceId: data.NatureOfOccurrenceId,
              NatureOfOccurrenceName: data.NatureOfOccurrenceName,
              NCComments: data.NCComments,
              ClosureDate: data.ClosureDate,
              InsertedOn: data.ClosureDate,
              ImagePath: data.ImagePath,
              ImagePath2: data.ImagePath2,
              ImagePath3: data.ImagePath3,
              IsOnlineUploaded: data.IsOnlineUploaded,
              RootCause: data.RootCause,
              CorrectiveAction: data.CorrectiveAction,
              PreventiveAction: data.PreventiveAction,
              ImagePathContractor: data.ImagePathContractor,
              ImagePathContractor2: data.ImagePathContractor2,
              ImagePathContractor3: data.ImagePathContractor3,
              IsDownloadedFromOnline: data.IsDownloadedFromOnline,
              OnlineDataId: data.OnlineDataId,
              FinalStatus: data.FinalStatus,
              ApprovalImage: data.ApprovalImage,
              ApprovalImage2: data.ApprovalImage2,
              ApprovalImage3: data.ApprovalImage3,
              ENTRY_TYPE: data.ENTRY_TYPE,
              RejectionReason: data.RejectionReason,
              ReFixed: data.ReFixed,
              InsertedOn: data.InsertedOn,
              ItemName: data.ItemName,
              Category: data.Category,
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

/* Architect QHour Releted Functions */
export function saveArchitectQHour_Master(qHourData) {
  let currentDate = DateHelper.GetCurrentDate();

  let sqlQuery = ` INSERT INTO ARCHITECTQHOUR_MASTER (SubmitLat, SubmitLong, UserWithinFence , Address,Distance, ProjectID, ProjectName, PhaseId, PhaseName, TowerId, TowerName, 
        FloorId, FloorName, FlatId, FlatNo, MasterLocationId, MasterLocation, ContractorId, ContractorName, ActivityId, 
        ActivityName, RejectionReason, IsRejected, OnlineDataId, ENTRY_TYPE, EntryDate, RootCause, CorrectiveAction, PreventiveAction, ImagePathContractor, ReFixed) 
        VALUES (?,?,?,?,?,  ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', '-1', '0', '${Enums.PMCHECK_ENTRY_TYPE.OFFLINE_ENTRY}', '${currentDate}', ?, ?, ?, ?, -1) `;
  if (qHourData.Id > 0) {
    sqlQuery = `UPDATE ARCHITECTQHOUR_MASTER SET  SubmitLat = ?, SubmitLong = ?, UserWithinFence  = ?, Address=?,Distance = ?,  ProjectID=?, ProjectName=?, PhaseId=?, PhaseName=?, TowerId=?, TowerName=?, 
        FloorId=?, FloorName=?, FlatId=?, FlatNo=?, MasterLocationId=?, MasterLocation=?, ContractorId=?, ContractorName=?, 
        ActivityId=?, ActivityName=?, RejectionSolved=1, EntryDate='${currentDate}', RootCause=?, CorrectiveAction=?, 
        PreventiveAction=?, ImagePathContractor=? WHERE Id=${qHourData.Id}`;
  }
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          qHourData.SubmitLat,
          qHourData.SubmitLong,
          qHourData.UserWithinFence,
          qHourData.Address,
          qHourData.Distance,
          qHourData.ProjectID,
          qHourData.ProjectName,
          qHourData.PhaseId,
          qHourData.PhaseName,
          qHourData.TowerId,
          qHourData.TowerName,
          qHourData.FloorId,
          qHourData.FloorName,
          qHourData.FlatId,
          qHourData.FlatNo,
          '0', // auditData.MasterLocationId,
          qHourData.MasterLocation,
          qHourData.ContractorId,
          qHourData.ContractorName,
          qHourData.ActivityId,
          qHourData.ActivityName,
          qHourData.RootCause,
          qHourData.CorrectiveAction,
          qHourData.PreventiveAction,
          qHourData.ImagePathContractor,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

export async function saveArchitectQHour_Child(
  qhourChildData,
  masterId,
  clearImages = false,
) {
  // if (auditData.ImagePath1 != null && auditData.ImagePath1.includes('ContentFiles')) {
  //     auditData.ImagePath1 = await ImageDownloader.DownloadFileFromURL(auditData.ImagePath1);
  //     console.log('Downloaded Audit 1 : ', auditData.ImagePath1);
  // }

  // if (auditData.ImagePath2 != null && auditData.ImagePath2.includes('ContentFiles')) {
  //     auditData.ImagePath2 = await ImageDownloader.DownloadFileFromURL(auditData.ImagePath2);
  //     console.log('Downloaded Audit 2 : ', auditData.ImagePath2);
  // }

  // if (auditData.ImagePath3 != null && auditData.ImagePath3.includes('ContentFiles')) {
  //     auditData.ImagePath3 = await ImageDownloader.DownloadFileFromURL(auditData.ImagePath3);
  //     console.log('Downloaded Audit 3 : ', auditData.ImagePath3);
  // }

  if (clearImages) {
    qhourChildData.ImagePath1 = '';
    qhourChildData.ImagePath2 = '';
    qhourChildData.ImagePath3 = '';
  }

  let sqlQuery = ` INSERT INTO ARCHITECTQHOUR_Child (MasterId, ActivityId, GroupId, GroupName, ItemId, ItemName, Answer, Remarks,
            ImagePath1, ImagePath2, ImagePath3, PMCDescription) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) `;
  if (qhourChildData.Id > 0) {
    sqlQuery = `UPDATE ARCHITECTQHOUR_Child SET MasterId=?, ActivityId=?, GroupId=?, GroupName=?, ItemId=?, ItemName=?, 
            Answer=?, Remarks=?, ImagePath1=?, ImagePath2=?, ImagePath3=?, PMCDescription=? WHERE Id=${qhourChildData.Id}`;
  }
  promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [
          masterId,
          qhourChildData.ActivityId,
          qhourChildData.GroupId,
          qhourChildData.GroupName,
          qhourChildData.ItemId,
          qhourChildData.ItemName,
          qhourChildData.Answer,
          qhourChildData.Remarks,
          qhourChildData.ImagePath1,
          qhourChildData.ImagePath2,
          qhourChildData.ImagePath3,
          qhourChildData.PMCDescription,
        ],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });

  return promise;
}

function getArchitectQHourList_Child(masterId) {
  let sqlQuery = ` SELECT * FROM ARCHITECTQHOUR_Child WHERE MasterId=${masterId} `;

  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        sqlQuery,
        [],
        (_, result) => {
          const dataList = [];
          for (let i = 0; i < result.rows.length; i++) {
            let data = result.rows.item(i);
            dataList.push({
              Id: data.Id,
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

export function getArchitectQHourList(filters = '', orderBy = 'Id DESC') {
  let sqlQuery = ` SELECT * FROM ARCHITECTQHOUR_MASTER `;
  if (filters.length > 0) {
    sqlQuery += ` WHERE ${filters} `;
  }
  if (orderBy.length > 0) {
    sqlQuery += ` ORDER BY ${orderBy} `;
  }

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
              RootCause: data.RootCause,
              CorrectiveAction: data.CorrectiveAction,
              PreventiveAction: data.PreventiveAction,
              ImagePathContractor: data.ImagePathContractor,
              IsRejected: data.IsRejected,
              OnlineDataId: data.OnlineDataId,
              RejectionSolved: data.RejectionSolved,
              EntryDate: data.EntryDate,
              ENTRY_TYPE: data.ENTRY_TYPE,
              ReFixed: data.ReFixed,
              CheckListData: [],
            });
          }

          for (let i = 0; i < dataList.length; i++) {
            let data = await getArchitectQHourList_Child(dataList[i].Id);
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

export function deleteArchitectQHour(Id) {
  let sqlQuery = `DELETE FROM ARCHITECTQHOUR_MASTER WHERE Id=${Id}`;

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

  return promise;
}

/* ================  */
export async function clearEntireDatabase() {
  new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        `DELETE FROM TestRepo WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared TestRepo Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - TestRepo Clear Table', error);
          reject(error);
        },
      );
      tx.executeSql(
        `DELETE FROM Structural_Master WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared Structural_Master Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - Structural_Master Clear Table', error);
          reject(error);
        },
      );

      tx.executeSql(
        `DELETE FROM Structural_Child WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared Structural_Child Table');
          resolve(result);
        },
        (_, error) => {
          console.log('ERR - Structural_Child Clear Table', error);
          reject(error);
        },
      );

      tx.executeSql(
        `DELETE FROM GeoFence WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared GeoFence Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - GeoFence Clear Table', error);
          reject(error);
        },
      );

      tx.executeSql(
        `DELETE FROM NonCompliance WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared NC Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - NC Clear Table', error);
          reject(error);
        },
      );

      tx.executeSql(
        `DELETE FROM WorkInspection_Master WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared WIR_Master Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - WIR_Master Clear Table', error);
          reject(error);
        },
      );

      tx.executeSql(
        `DELETE FROM WorkInspection_Child WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared WIR_Child Table');
          resolve(result);
        },
        (_, error) => {
          console.log('ERR - WIR_Child Clear Table', error);
          reject(error);
        },
      );

      tx.executeSql(
        `DELETE FROM Audit_Master WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared Audit_Master Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - Audit_Master Clear Table', error);
          reject(error);
        },
      );

      tx.executeSql(
        `DELETE FROM Audit_Master1 WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared Audit_Master Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - Audit_Master Clear Table', error);
          reject(error);
        },
      );

      tx.executeSql(
        `DELETE FROM Audit_Child WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared Audit_Child Table');
          resolve(result);
        },
        (_, error) => {
          console.log('ERR - Audit_Child Clear Table', error);
          reject(error);
        },
      );

      tx.executeSql(
        `DELETE FROM Audit_Planner WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared Audit_Planner Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - Audit_Planner Clear Table', error);
          reject(error);
        },
      );
      tx.executeSql(
        `DELETE FROM Audit_Planner1 WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared Audit_Planner Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - Audit_Planner Clear Table', error);
          reject(error);
        },
      );

      tx.executeSql(
        `DELETE FROM Snagging_Master WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared Snagging_Master Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - Snagging_Master Clear Table', error);
          reject(error);
        },
      );

      tx.executeSql(
        `DELETE FROM Snagging_Child WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared Snagging_Child Table');
          resolve(result);
        },
        (_, error) => {
          console.log('ERR - Snagging_Child Clear Table', error);
          reject(error);
        },
      );

      tx.executeSql(
        `DELETE FROM PMCHECK_MASTER WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared PMCHECK_MASTER Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - PMCHECK_MASTER Clear Table', error);
          reject(error);
        },
      );
      tx.executeSql(
        `DELETE FROM PMCHECK_Child WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared PMCHECK_CHILD Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - PMCHECK_CHILD Clear Table', error);
          reject(error);
        },
      );

      tx.executeSql(
        `DELETE FROM ARCHITECTQHOUR_MASTER WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared ARCHITECTQHOUR_MASTER Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - ARCHITECTQHOUR_MASTER Clear Table', error);
          reject(error);
        },
      );
      tx.executeSql(
        `DELETE FROM ARCHITECTQHOUR_Child WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared ARCHITECTQHOUR_CHILD Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - ARCHITECTQHOUR_CHILD Clear Table', error);
          reject(error);
        },
      );

      tx.executeSql(
        `DELETE FROM OHCHECK_MASTER WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared OHCHECK_MASTER Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - OHCHECK_MASTER Clear Table', error);
          reject(error);
        },
      );
      tx.executeSql(
        `DELETE FROM OHCHECK_Child WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared OHCHECK_Child Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - OHCHECK_Child Clear Table', error);
          reject(error);
        },
      );

      tx.executeSql(
        `DELETE FROM CHCHECK_MASTER WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared CHCHECK_MASTER Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - CHCHECK_MASTER Clear Table', error);
          reject(error);
        },
      );
      tx.executeSql(
        `DELETE FROM CHCHECK_Child WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared CHCHECK_Child Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - CHCHECK_Child Clear Table', error);
          reject(error);
        },
      );
      tx.executeSql(
        `DELETE FROM PMCHECK_FAILED WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared PMCHECK_FAILED Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - PMCHECK_FAILED Clear Table', error);
          reject(error);
        },
      );

      // CC check delete
      tx.executeSql(
        `DELETE FROM CCCHECK_MASTER WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared CCCHECK_MASTER Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - CCCHECK_MASTER Clear Table', error);
          reject(error);
        },
      );
      tx.executeSql(
        `DELETE FROM CCCHECK_Child WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared CCCHECK_Child Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - CCCHECK_Child Clear Table', error);
          reject(error);
        },
      );

      // PD check delete
      tx.executeSql(
        `DELETE FROM PDCHECK_MASTER WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared PDCHECK_MASTER Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - PDCHECK_MASTER Clear Table', error);
          reject(error);
        },
      );
      tx.executeSql(
        `DELETE FROM PDCHECK_Child WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared PDCHECK_Child Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - PDCHECK_Child Clear Table', error);
          reject(error);
        },
      );

      // RH check delete
      tx.executeSql(
        `DELETE FROM RHCHECK_MASTER WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared RHCHECK_MASTER Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - RHCHECK_MASTER Clear Table', error);
          reject(error);
        },
      );
      tx.executeSql(
        `DELETE FROM RHCHECK_Child WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared RHCHECK_Child Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - RHCHECK_Child Clear Table', error);
          reject(error);
        },
      );

      // ZCEO check delete
      tx.executeSql(
        `DELETE FROM ZCEOCHECK_MASTER WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared ZCEOCHECK_MASTER Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - ZCEOCHECK_MASTER Clear Table', error);
          reject(error);
        },
      );
      tx.executeSql(
        `DELETE FROM ZCEOCHECK_Child WHERE Id > 0 `,
        [],
        (_, result) => {
          console.log('Cleared ZCEOCHECK_Child Table');
          //resolve(result);
        },
        (_, error) => {
          console.log('ERR - ZCEOCHECK_Child Clear Table', error);
          reject(error);
        },
      );
    });
  });
}

// async function openLocalDatabase() {
//   return;
//   //  Not Using This Because Of Stupid IOS
//   const internalDbName = "primary_v4.db"; // (set v4)
//   let sqlDir = FileSystem.documentDirectory + "SQLite/";

//   sqlDir = Platform.OS === "android" ? sqlDir : sqlDir.replace("file://", "");

//   if (!(await FileSystem.getInfoAsync(sqlDir + internalDbName)).exists) {
//     await FileSystem.makeDirectoryAsync(sqlDir, { intermediates: true });

//     const asset = Asset.fromModule(
//       require("./../assets/database/godrej_data.db")
//     );

//     await FileSystem.downloadAsync(asset.uri, sqlDir + internalDbName);

//     console.log("Uploaded New Database");
//     const _title = asset.uri + "\n \n TO \n \n " + sqlDir + internalDbName;
//     Alert.alert("Created New Database.", _title);
//   }

//   if (!(await FileSystem.getInfoAsync(sqlDir + internalDbName)).exists) {
//     Alert.alert("File Error", "Database File Does Not Exists");
//   }

//   //let _databaseName = Platform.OS === 'android' ? internalDbName : sqlDir + internalDbName;
//   database = SQLite.openDatabase(internalDbName);

//   //Alert.alert(database.toString());
// }
