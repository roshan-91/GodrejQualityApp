import * as SqliteHelper from '../utils/localStorage/sqlite.utils';
import * as NcUploadService from './NcUpload.service';
import * as PMCheckFailedUploadService from './PMCheckFailedUpload.service';
import * as WirUploadService from './WIRUpload.service';
import * as AuditUploadService from './AuditUpload.service';
import * as GeoFenceUploadService from './GeoFensUpload.service';
import * as PMCheckUploadService from './PMCheckUpload.service';
import * as CCCheckUploadService from './CCCheckUpload.service';
import * as PDCheckUploadService from './PDCheckUpload.service';
import * as RHCheckUploadService from './RHCheckUpload.service';
import * as ZCEOCheckUploadService from './ZCEOCheckUpload.service';
import * as ArchitectQHourUpload from './ArchitectQHourUpload.service';
import * as OHCheckUploadService from './OHCheckUpload.service';
import * as CHCheckUploadService from './CHCheckUpload.service';
import * as SnaggingUploadService from './SnaggingUpload.service';
import * as TestRepoUploadServices from './TestRepoUpload.services';
import * as StruRepoUploadServices from './StruRepoUpload.services';
import {Alert} from 'react-native';
import {GetData} from './../store/LocalStorage';
import Enums from './../constants/Enums';
import {DownloadWIRValidationData} from './Downloader.service';
import * as StrRepoHelper from '../utils/localStorage/strRepo_local';

import * as AsyncStorage from '../store/LocalStorage';
import {handleError} from '../utils/flashMsg';

export async function UploadStrRepoData() {
  const SessionData = await GetData('session');

  /* =========  If GPL OR PMC ========= */
  if (
    SessionData.Category === Enums.USER_TYPE.PMC ||
    SessionData.Category === Enums.USER_TYPE.Employee
  ) {
    await UploadStrRepoComplianceList(SessionData);
  }

  /* =========  If CONSULTANT ========= */
  if (
    SessionData.Category === Enums.USER_TYPE.Employee &&
    SessionData.UserRole === Enums.EMPLOYEE_ROlE.CONSULTANT
  ) {
    await UploadStrRepoList(SessionData);
    await UploadStrRepoApprovalList(SessionData);
  }
}

async function UploadStrRepoApprovalList(SessionData) {
  return await StrRepoHelper.getStruRepoList(
    `ENTRY_TYPE = '${Enums.STRUCTURAL_REPO_ENTRY_TYPE.DOWNLOADED_CONSULTANT}'  AND MasterListStatus  IN  ( ${Enums.LIST_STATUS.APPROVED} , ${Enums.LIST_STATUS.REJECT} ) `,
  )
    .then(async data => {
      for (const StrRepoData of data) {
        let uploadResult =
          await StruRepoUploadServices.UploadApproveRejectConsultant(
            StrRepoData,
            SessionData,
          );

        if (uploadResult.success) {
          console.log(
            `Str Repo ID complinace : ${StrRepoData.Id} Success (Fresh Entry)`,
          );
          await StrRepoHelper.deleteStruRepo(StrRepoData.Id);
        } else {
          Alert.alert(
            'Upload Error Structure Repo',
            `${uploadResult.errorMessage}`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('Upload Error Structure Repo', `${error.message.toString()}`);
    });
}

async function UploadStrRepoComplianceList(SessionData) {
  return await StrRepoHelper.getStruRepoList(
    ` (
        (
          ENTRY_TYPE = '${Enums.STRUCTURAL_REPO_ENTRY_TYPE.DOWNLOADED_PENDING_GPL}' 
          OR 
          ENTRY_TYPE = '${Enums.STRUCTURAL_REPO_ENTRY_TYPE.DOWNLOADED_REJECTED_GPL}'
        ) 
        AND MasterListStatus = ${Enums.LIST_STATUS.COMPLIANCE}
      )
      `,
  )
    .then(async data => {
      for (const StrRepoData of data) {
        let uploadResult =
          await StruRepoUploadServices.UploadComplinaceStrRepoGPL(
            StrRepoData,
            SessionData,
          );

        if (uploadResult.success) {
          console.log(
            `Str Repo ID complinace : ${StrRepoData.Id} Success (Fresh Entry)`,
          );
          await StrRepoHelper.deleteStruRepo(StrRepoData.Id);
        } else {
          Alert.alert(
            'Upload Error Structure Repo',
            `${uploadResult.errorMessage}`,
          );
          if (uploadResult.errorMessage == 'Record already complianced.') {
            await StrRepoHelper.deleteStruRepo(StrRepoData.Id);
          }
        }
      }
    })
    .catch(error => {
      Alert.alert('Upload Error Structure Repo', `${error.message.toString()}`);
    });
}

async function UploadStrRepoList(SessionData) {
  return await StrRepoHelper.getStruRepoList(
    ` ENTRY_TYPE = '${Enums.STRUCTURAL_REPO_ENTRY_TYPE.OFFLINE_ENTRY}' `,
  )
    .then(async data => {
      for (const StrRepoData of data) {
        let uploadResult = await StruRepoUploadServices.UploadStrRepoDetails(
          StrRepoData,
          SessionData,
        );

        if (uploadResult.success) {
          console.log(`Str Repo ID : ${StrRepoData.Id} Success (Fresh Entry)`);
          let deleteResult = await StrRepoHelper.deleteStruRepo(StrRepoData.Id);
        } else {
          Alert.alert(
            'Upload Error',
            `ID : ${StrRepoData.Id} Failed To Upload Structure Repo (Fresh Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('Upload Error Structure Repo', `${error.message.toString()}`);
    });
}

export async function UploadTestRepo() {
  const SessionData = await GetData('session');

  /* =========  If Contractor   ========= */
  if (SessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
    await UploadGplTestRepoList(SessionData);
    await UploadContractorCompliance(SessionData);
  }

  /* =========  If PMC Or Employee  ========= */
  if (
    SessionData.Category === Enums.USER_TYPE.Employee ||
    SessionData.Category === Enums.USER_TYPE.PMC
  ) {
    await UploadGplTestRepoList(SessionData);
    await UploadGplApproveReject(SessionData);
  }
}

async function UploadContractorCompliance(SessionData) {
  let filters = `ENTRY_TYPE = '${Enums.TESTREPO_ENTRY_TYPE.REJECTED_CONTRACTOR}' 
              AND Status = ${Enums.LIST_STATUS.COMPLIANCE}`;
  return await SqliteHelper.getTestRepoList(filters)
    .then(async data => {
      for (const testRepo of data) {
        let uploadResult =
          await TestRepoUploadServices.uploadContractorCompliace(
            testRepo,
            SessionData,
          );
        console.log('Test Approval API Result : ', uploadResult);
        if (uploadResult.success) {
          console.log(
            `Test Repo ID : ${testRepo.Id} Success ( Test Repo Approve Rejcect)  ID : ${uploadResult.geoFenceData}`,
          );
          await SqliteHelper.deleteTestRepo(testRepo.Id);
        } else {
          console.log(
            'Upload Error',
            `ID : ${testRepo.Id} Failed To Upload (Approve, Reject Entry)`,
          );
          Alert.alert(
            'Upload Error',
            `ID : ${testRepo.Id} Failed To Upload (Approve, Reject Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('Upload Error', `${error.message.toString()}`);
    });
}
async function UploadGplApproveReject(SessionData) {
  let filters = ` ENTRY_TYPE = '${Enums.TESTREPO_ENTRY_TYPE.DOWNLOADED_PMC}' 
               AND Status  IN  ( ${Enums.LIST_STATUS.APPROVED} , ${Enums.LIST_STATUS.REJECT} )`;
  return await SqliteHelper.getTestRepoList(filters)
    .then(async data => {
      for (const testRepo of data) {
        let uploadResult =
          await TestRepoUploadServices.uploadGPLTestRepoApproveReject(
            testRepo,
            SessionData,
          );
        console.log('Test Approval API Result : ', uploadResult);
        if (uploadResult.success) {
          console.log(
            `Test Repo ID : ${testRepo.Id} Success ( Test Repo Approve Rejcect)  ID : ${uploadResult.geoFenceData}`,
          );
          await SqliteHelper.deleteTestRepo(testRepo.Id);
        } else {
          console.log(
            'Upload Error',
            `ID : ${testRepo.Id} Failed To Upload (Approve, Reject Entry)`,
          );
          Alert.alert(
            'Upload Error',
            `ID : ${testRepo.Id} Failed To Upload (Approve, Reject Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('Upload Error', `${error.message.toString()}`);
    });
}

async function UploadGplTestRepoList(SessionData) {
  let filters = `ENTRY_TYPE = '${Enums.TESTREPO_ENTRY_TYPE.OFFLINE_ENTRY}'  `;
  return await SqliteHelper.getTestRepoList(filters)
    .then(async data => {
      for (const testRepo of data) {
        let uploadResult = await TestRepoUploadServices.uploadTestRepoList(
          testRepo,
          SessionData,
        );
        console.log('Test Approval API Result : ', uploadResult);
        if (uploadResult.success) {
          console.log(
            `Test Repo ID : ${testRepo.Id} Success ( Test Repo Entry) NEW ID : ${uploadResult.geoFenceData}`,
          );
          let deleteResult = await SqliteHelper.deleteTestRepo(testRepo.Id);
        } else {
          console.log(
            'Upload Error',
            `ID : ${testRepo.Id} Failed To Upload (Fresh Entry)`,
          );
          Alert.alert(
            'Upload Error',
            `ID : ${testRepo.Id} Failed To Upload (Fresh Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('Upload Error', `${error.message.toString()}`);
    });
}

export async function UploadSnaggingData() {
  const SessionData = await GetData('session');

  /* =========  If Contractor   ========= */
  if (SessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
    await UploadContractorSnaggingList(SessionData);
    await UploadRejectedReFixSnaggingList(SessionData);
  }

  /* =========  If PMC Or Employee  ========= */
  if (
    SessionData.Category === Enums.USER_TYPE.Employee ||
    SessionData.Category === Enums.USER_TYPE.PMC ||
    SessionData.Category === Enums.USER_TYPE.AuditTeam
  ) {
    await UploadSnaggingList(SessionData);
    await UploadSnaggingApprovals(SessionData);
  }
}

export async function UploadAuditData() {
  const SessionData = await GetData('session');

  /* =========  If Contractor   ========= */
  if (SessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
    await UploadContractorAuditList(SessionData);
    await UploadRejectedReFixAuditList(SessionData);
  }

  /* =========  If PMC Or Employee  ========= */
  if (
    SessionData.Category === Enums.USER_TYPE.Employee ||
    SessionData.Category === Enums.USER_TYPE.PMC ||
    SessionData.Category === Enums.USER_TYPE.AuditTeam
  ) {
    await UploadAuditList(SessionData);
    await UploadAuditApprovals(SessionData);
  }
}

export const UploadGeoFenceData = async SessionData => {
  await UploadGeoFenceDataList(SessionData);
};

export async function UploadPMCheckData() {
  const SessionData = await GetData('session');
  console.log('=============== START PM CHECK UPLOADING =====================');
  /* =========  If Contractor   ========= */
  if (SessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
    console.log('No Data Upload For PMCHECK Cause Contractor');
  }

  /* =========  If PMC Or Employee  ========= */
  if (
    SessionData.Category === Enums.USER_TYPE.Employee ||
    SessionData.Category === Enums.USER_TYPE.PMC
  ) {
    await UploadPMCCheckList(SessionData);
  }
}

export async function UploadCCCheckData() {
  const SessionData = await GetData('session');
  console.log('=============== START CC CHECK UPLOADING =====================');
  /* =========  If Contractor   ========= */
  if (SessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
    console.log('No Data Upload For CCCHECK Cause Contractor');
  }

  /* =========  If PMC Or Employee  ========= */
  if (
    SessionData.Category === Enums.USER_TYPE.Employee ||
    SessionData.Category === Enums.USER_TYPE.PMC
  ) {
    await UploadCCCCheckList(SessionData);
  }
}

export async function UploadPDCheckData() {
  const SessionData = await GetData('session');
  console.log('=============== START PD CHECK UPLOADING =====================');
  /* =========  If Contractor   ========= */
  if (SessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
    console.log('No Data Upload For PDCHECK Cause Contractor');
  }

  /* =========  If PMC Or Employee  ========= */
  if (
    SessionData.Category === Enums.USER_TYPE.Employee ||
    SessionData.Category === Enums.USER_TYPE.PMC
  ) {
    await UploadPDCCheckList(SessionData);
  }
}

export async function UploadRHCheckData() {
  const SessionData = await GetData('session');
  console.log('=============== START RH CHECK UPLOADING =====================');
  /* =========  If Contractor   ========= */
  if (SessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
    console.log('No Data Upload For RHCHECK Cause Contractor');
  }

  /* =========  If PMC Or Employee  ========= */
  if (
    SessionData.Category === Enums.USER_TYPE.Employee ||
    SessionData.Category === Enums.USER_TYPE.PMC
  ) {
    await UploadRHCCheckList(SessionData);
  }
}
export async function UploadZCEOCheckData() {
  const SessionData = await GetData('session');
  console.log(
    '=============== START ZCEO CHECK UPLOADING =====================',
  );
  /* =========  If Contractor   ========= */
  if (SessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
    console.log('No Data Upload For ZCEOCHECK Cause Contractor');
  }

  /* =========  If PMC Or Employee  ========= */
  if (
    SessionData.Category === Enums.USER_TYPE.Employee ||
    SessionData.Category === Enums.USER_TYPE.PMC
  ) {
    await UploadZCEOCheckList(SessionData);
  }
}

export async function UploadArchitectQHourData() {
  const SessionData = await GetData('session');
  console.log(
    '=============== START ArchitectQHour UPLOADING =====================',
  );
  /* =========  If Contractor   ========= */
  if (SessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
    console.log('No Data Upload For Architect Q-Hour Cause Contractor');
  }

  /* =========  If PMC Or Employee  ========= */
  if (
    SessionData.Category === Enums.USER_TYPE.Employee ||
    SessionData.Category === Enums.USER_TYPE.PMC
  ) {
    await UploadArchitectQHourList(SessionData);
  }
}

export async function UploadOHCheckData() {
  const SessionData = await GetData('session');
  console.log('=============== START OH CHECK UPLOADING =====================');
  /* =========  If Contractor   ========= */
  if (SessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
    console.log('No Data Upload For OHCHECK Cause Contractor');
  }

  /* =========  If PMC Or Employee  ========= */
  if (
    SessionData.Category === Enums.USER_TYPE.Employee ||
    SessionData.Category === Enums.USER_TYPE.PMC
  ) {
    await UploadOHCheckList(SessionData);
  }
}

export async function UploadCHCheckData() {
  const SessionData = await GetData('session');
  console.log('=============== START CH CHECK UPLOADING =====================');
  /* =========  If Contractor   ========= */
  if (SessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
    console.log('No Data Upload For CHCHECK Cause Contractor');
  }

  /* =========  If PMC Or Employee  ========= */
  if (
    SessionData.Category === Enums.USER_TYPE.Employee ||
    SessionData.Category === Enums.USER_TYPE.PMC
  ) {
    await UploadCHCheckList(SessionData);
    await UploadCHCheckList(SessionData);
  }
}

export async function UploadWIRData() {
  const SessionData = await GetData('session');

  /* =========  If Contractor   ========= */
  if (SessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
    await UploadWIRList(SessionData);
    await UploadRejectedWIRList(SessionData);
  }

  /* =========  If Quality Team   ========= */
  if (SessionData.Category === Enums.USER_TYPE.QualityTeam) {
    await UploadWIRQualityApproval(SessionData);
  }

  /* =========  If PMC Or Employee  ========= */
  if (
    SessionData.Category === Enums.USER_TYPE.Employee ||
    SessionData.Category === Enums.USER_TYPE.PMC
  ) {
    await UploadWIRApprovals(SessionData);
    await UploadWIRList(SessionData);
  }
  if (SessionData.UserRole === Enums.EMPLOYEE_ROlE.SQH) {
    await UploadWIRApprovalsSQH(SessionData);
    await UploadWIRIgnoreSQH(SessionData);
  }

  await DownloadWIRValidationData();
}

export async function UploadNCData() {
  const SessionData = await GetData('session');

  /* =========  If Contractor   ========= */
  if (SessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
    await UploadContractorDetails(SessionData);
  }

  /* =========  If Contractor   ========= */
  if (SessionData.Category === Enums.USER_TYPE.QualityTeam) {
    await UploadQualityApproval(SessionData);
  }

  /* =========  If PMC Or Employee  ========= */
  if (
    SessionData.Category === Enums.USER_TYPE.Employee ||
    SessionData.Category === Enums.USER_TYPE.PMC
  ) {
    await UploadNCList(SessionData);
    await UploadPMCApproval(SessionData);
  }
}

export async function UploadPMCheckFailedData() {
  const SessionData = await GetData('session');

  /* =========  If Contractor   ========= */
  if (SessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
    await UploadPMCheckFailedContractorDetails(SessionData);
  }

  /* =========  If PMC Or Employee  ========= */
  if (
    SessionData.Category === Enums.USER_TYPE.Employee ||
    SessionData.Category === Enums.USER_TYPE.PMC
  ) {
    await UploadPMCheckFailedPMCApproval(SessionData);
  }
}

export async function UploadAllRequiredData(SessionData) {
  await UploadWIRData();
  await UploadNCData();
  await UploadPMCheckFailedData();
  await UploadAuditData();
}

//  Upload test Repo

//  Upload Approvals Of PMC
async function UploadSnaggingApprovals(SessionData) {
  return await SqliteHelper.getSnaggingList(
    ` ENTRY_TYPE = '${Enums.SNAGGING_ENTRY_TYPE.DOWNLOADED_PMC}' AND IsRejected > -1 `,
  )
    .then(async data => {
      for (const snaggingData of data) {
        // let uploadResult = await SnaggingUploadService.UploadRejectedSnaggingDetails(snaggingData, SessionData);
        // if (uploadResult.success) {
        //     console.log(`Snagging ID : ${snaggingData.Id} Success (REJECT DATA UPDATE) NEW ID : ${uploadResult.data}`);
        // } else {
        //     Alert.alert('Snagging Upload Error', `ID : ${snaggingData.Id} Failed To Upload (Fresh Entry)`);
        // }

        let uploadResult = await SnaggingUploadService.UploadSnaggingApproval(
          snaggingData,
          SessionData,
        );
        console.log('Snag Approval API Result : ', uploadResult);
        if (uploadResult.success) {
          console.log(
            `Snagging ID : ${snaggingData.Id} Success (Approval Snagging Entry) NEW ID : ${uploadResult.data}`,
          );
          let deleteResult = await SqliteHelper.deleteSnagging(snaggingData.Id);
          console.log('====================================');
          console.log('Deleted From Local Snag', deleteResult);
          console.log('====================================');
        } else {
          console.log(
            'Upload Error',
            `ID : ${snaggingData.Id} Failed To Upload (Fresh Entry)`,
          );
          Alert.alert(
            'Upload Error',
            `ID : ${snaggingData.Id} Failed To Upload (Fresh Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('Upload Error', `${error.message.toString()}`);
    });
}

//  Uploading Fresh Entry BY PMC User
async function UploadSnaggingList(SessionData) {
  return await SqliteHelper.getSnaggingList(
    ` ENTRY_TYPE = '${Enums.SNAGGING_ENTRY_TYPE.OFFLINE_ENTRY}' `,
  )
    .then(async data => {
      for (const snaggingData of data) {
        let uploadResult = await SnaggingUploadService.UploadSnaggingDetails(
          snaggingData,
          SessionData,
        );
        if (uploadResult.success) {
          console.log(
            `Snagging ID : ${snaggingData.Id} Success (Fresh Snagging Entry) NEW ID : ${uploadResult.data}`,
          );
          let deleteResult = await SqliteHelper.deleteSnagging(snaggingData.Id);
          console.log('====================================');
          console.log('Deleted From Local Snag', deleteResult);
          console.log('====================================');
        } else {
          Alert.alert(
            'Snagging Upload Error',
            `ID : ${snaggingData.Id} Failed To Upload (Fresh Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('Snagging Upload Error', `${error.message.toString()}`);
    });
}

//  Uploading Rejected Re-Fix Entry BY Contractor
async function UploadRejectedReFixSnaggingList(SessionData) {
  return await SqliteHelper.getSnaggingList(
    ` ENTRY_TYPE='${Enums.SNAGGING_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND ReFixed=1 `,
  )
    .then(async data => {
      for (const snaggingData of data) {
        // let uploadResult = await SnaggingUploadService.UploadRejectedSnaggingDetails(snaggingData, SessionData);
        // if (uploadResult.success) {
        //     console.log(`Snagging ID : ${snaggingData.Id} Success (REJECT DATA REFIX UPDATE) NEW ID : ${uploadResult.data}`);
        // } else {
        //     Alert.alert('Snagging Upload Error', `ID : ${snaggingData.Id} Failed To Upload (REJECT DATA REFIX UPDATE)`);
        // }

        let uploadResult = await SnaggingUploadService.UploadContractorDetails(
          snaggingData,
          SessionData,
        );
        if (uploadResult.success) {
          console.log(
            `Snagging ID : ${snaggingData.Id} Success (Remarks Of Snagging Entry) NEW ID : ${uploadResult.data}`,
          );
          let deleteResult = await SqliteHelper.deleteSnagging(snaggingData.Id);
          console.log('====================================');
          console.log('Deleted From Local Snag', deleteResult);
          console.log('====================================');
        } else {
          Alert.alert(
            'Upload Error',
            `ID : ${snaggingData.Id} Failed To Upload (Remarks Of Snagging Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('Snagging Upload Error', `${error.message.toString()}`);
    });
}

//  Uploading Fixed Entry BY Contractor
async function UploadContractorSnaggingList(SessionData) {
  return await SqliteHelper.getSnaggingList(
    ` ENTRY_TYPE='${Enums.SNAGGING_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}' AND ReFixed=1 `,
  )
    .then(async data => {
      for (const snaggingData of data) {
        let uploadResult = await SnaggingUploadService.UploadContractorDetails(
          snaggingData,
          SessionData,
        );
        if (uploadResult.success) {
          console.log(
            `Snagging ID : (${snaggingData.Id}, ${snaggingData.OnlineDataId}) Success (Snagging Contractor Details Entry) NEW ID : ${uploadResult.data}`,
          );
          let deleteResult = await SqliteHelper.deleteSnagging(snaggingData.Id);
          console.log('====================================');
          console.log('Deleted From Local Snag', deleteResult);
          console.log('====================================');
        } else {
          Alert.alert(
            'Snagging Upload Error',
            `ID : ${snaggingData.Id} Failed To Upload (Contractor Details Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('Snagging Upload Error', `${error.message.toString()}`);
    });
}

//  Upload Approvals Of PMC
async function UploadAuditApprovals(SessionData) {
  return await SqliteHelper.getAuditList(
    ` ENTRY_TYPE = '${Enums.AUDIT_ENTRY_TYPE.DOWNLOADED_PMC}' AND IsRejected > -1 `,
  )
    .then(async data => {
      for (const auditData of data) {
        // let uploadResult = await AuditUploadService.UploadRejectedAuditDetails(auditData, SessionData);
        // if (uploadResult.success) {
        //     console.log(`Audit ID : ${auditData.Id} Success (REJECT DATA UPDATE) NEW ID : ${uploadResult.data}`);
        // } else {
        //     Alert.alert('Audit Upload Error', `ID : ${auditData.Id} Failed To Upload (Fresh Entry)`);
        // }

        let uploadResult = await AuditUploadService.UploadAuditApproval(
          auditData,
          SessionData,
        );

        if (uploadResult.success) {
          console.log(
            `Audit ID : ${auditData.Id} Success (Approval Audit Entry) NEW ID : ${uploadResult.data}`,
          );
          let deleteResult = await SqliteHelper.deleteAudit(auditData.Id);
        } else {
          Alert.alert(
            'Upload Error',
            `ID : ${auditData.Id} Failed To Upload (Fresh Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('Upload Error', `${error.message.toString()}`);
    });
}

//  Uploading Fresh Entry BY PMC User
async function UploadAuditList(SessionData) {
  return await SqliteHelper.getAuditList(
    ` ENTRY_TYPE = '${Enums.AUDIT_ENTRY_TYPE.OFFLINE_ENTRY}' `,
  )
    .then(async data => {
      for (const auditData of data) {
        let uploadResult = await AuditUploadService.UploadAuditDetails(
          auditData,
          SessionData,
        );

        // if (uploadResult.success) {
        //   console.log(
        //     `Audit ID : ${auditData.Id} Success (Fresh Audit Entry) NEW ID : ${uploadResult.data}`,
        //   );
        // Alert.alert('success' , 'Audit uploaded')

        // } else {
        //   Alert.alert(
        //     'Audit Upload Error',
        //     `ID : ${auditData.Id} Failed To Upload (Fresh Entry)`,
        //   );
        // }
      }
    })
    .catch(error => {
      Alert.alert('Audit Upload Error', `${error.message.toString()}`);
    });
}

//  Uploading Rejected Re-Fix Entry BY Contractor
async function UploadRejectedReFixAuditList(SessionData) {
  return await SqliteHelper.getAuditList(
    ` ENTRY_TYPE='${Enums.AUDIT_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND ReFixed=1 `,
  )
    .then(async data => {
      for (const auditData of data) {
        // let uploadResult = await AuditUploadService.UploadRejectedAuditDetails(auditData, SessionData);
        // if (uploadResult.success) {
        //     console.log(`Audit ID : ${auditData.Id} Success (REJECT DATA REFIX UPDATE) NEW ID : ${uploadResult.data}`);
        // } else {
        //     Alert.alert('Audit Upload Error', `ID : ${auditData.Id} Failed To Upload (REJECT DATA REFIX UPDATE)`);
        // }

        let uploadResult = await AuditUploadService.UploadContractorDetails(
          auditData,
          SessionData,
        );
        console.log('UploadRejectedReFixAuditList api res', uploadResult);

        if (uploadResult.success) {
          console.log(
            `Audit ID : ${auditData.Id} Success (Remarks Of Audit Entry) NEW ID : ${uploadResult.data}`,
          );
          let deleteResult = await SqliteHelper.deleteAudit(auditData.Id);
        } else {
          Alert.alert(
            'Upload Error',
            `ID : ${auditData.Id} Failed To Upload (Remarks Of Audit Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('Audit Upload Error', `${error.message.toString()}`);
    });
}

//  Uploading Fixed Entry BY Contractor
async function UploadContractorAuditList(SessionData) {
  return await SqliteHelper.getAuditList(
    ` ENTRY_TYPE='${Enums.AUDIT_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}' AND ReFixed=1 `,
  )
    .then(async data => {
      for (const auditData of data) {
        let uploadResult = await AuditUploadService.UploadContractorDetails(
          auditData,
          SessionData,
        );

        if (uploadResult.success) {
          console.log(
            `Audit ID : (${auditData.Id}, ${auditData.OnlineDataId}) Success (Audit Contractor Details Entry) NEW ID : ${uploadResult.data}`,
          );
          let deleteResult = await SqliteHelper.deleteAudit(auditData.Id);
        } else {
          Alert.alert(
            'Audit Upload Error',
            `ID : ${auditData.Id} Failed To Upload (Contractor Details Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('Audit Upload Error', `${error.message.toString()}`);
    });
}

// upload geo fence data
const UploadGeoFenceDataList = async SessionData => {
  return await SqliteHelper.getGeoFenceList()
    .then(async data => {
      for (const geoFence of data) {
        let uploadResult = await GeoFenceUploadService.addGeoLocation(
          geoFence,
          SessionData,
        );

        if (uploadResult.success) {
          console.log(
            `Geo fence ID : ${geoFence.Id} Success (Fresh Audit Entry) NEW ID : ${uploadResult.data}`,
          );
          await SqliteHelper.deleteGeoFence(geoFence.Id);
        } else {
          Alert.alert(
            'geo fence Upload Error',
            `ID : ${geoFence.Id} Failed To Upload (Fresh Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('geo fence Upload Error', `${error.message.toString()}`);
    });
};

//  Uploading Fresh Entry BY Contractor
async function UploadWIRList(SessionData) {
  return await SqliteHelper.getWirList(
    ` ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.OFFLINE_ENTRY}' `,
  )
    .then(async data => {
      for (const wirData of data) {
        let uploadResult = await WirUploadService.UploadWIRDetails(
          wirData,
          SessionData,
        );
        if (uploadResult.success) {
          console.log(
            `WIR ID : ${wirData.Id} Success (Fresh WIR Entry) NEW ID : ${uploadResult.data}`,
          );
          let deleteResult = await SqliteHelper.deleteWIR(wirData.Id);
        } else {
          // Alert.alert(
          //   'WIR Upload Error',
          //   `ID : ${wirData.Id} Failed To Upload (Fresh Entry)`,
          // );
          handleError('Error ', uploadResult.errorMessage.toString());
        }
      }
    })
    .catch(error => {
      handleError('Error ', `${error.message.toString()}`);
      // Alert.alert('WIR Upload Error', `${error.message.toString()}`);
    });
}

//  Uploading Entry Approved By QA
async function UploadWIRQualityApproval(SessionData) {
  return await SqliteHelper.getWirList(
    ` ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.QA_APPROVAL_PENDING}' AND IsQAApproved > -1 `,
  )
    .then(async data => {
      for (const wirData of data) {
        let uploadResult = await WirUploadService.UploadQualityApproval(
          wirData,
          SessionData,
        );
        if (uploadResult.success) {
          console.log(
            `WIR ID : ${wirData.Id} Success (Quality WIR Entry) NEW ID : ${uploadResult.data}`,
          );
          let deleteResult = await SqliteHelper.deleteWIR(wirData.Id);
        } else {
          Alert.alert(
            'WIR Upload Error',
            `ID : ${wirData.Id} Failed To Upload (Quality Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('WIR Upload Error', `${error.message.toString()}`);
    });
}

//  Uploading Rejected Entry BY Contractor
async function UploadRejectedWIRList(SessionData) {
  return await SqliteHelper.getWirList(
    ` ENTRY_TYPE='${Enums.WIR_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND RejectionSolved=1 `,
  )
    .then(async data => {
      for (const wirData of data) {
        let uploadResult = await WirUploadService.UploadRejectedWIRDetails(
          wirData,
          SessionData,
          'update',
        );
        if (uploadResult.success) {
          console.log(
            `WIR ID : ${wirData.Id} Success (REJECTED WIR Entry) NEW ID : ${uploadResult.data}`,
          );
          let deleteResult = await SqliteHelper.deleteWIR(wirData.Id);
        } else {
          Alert.alert(
            'WIR Upload Error',
            `ID : ${wirData.Id} Failed To Upload (REJECTED Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('WIR Upload Error', `${error.message.toString()}`);
    });
}

//  Uploading Fresh Entry BY Contractor
async function UploadWIRApprovals(SessionData) {
  return await SqliteHelper.getWirList(
    ` ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.DOWNLOADED_PMC}' AND IsRejected > -1 `,
  )
    .then(async data => {
      for (const wirData of data) {
        let uploadResult = await WirUploadService.UploadRejectedWIRDetails(
          wirData,
          SessionData,
          'reject',
        );
        if (uploadResult.success) {
          console.log(
            `WIR ID : ${wirData.Id} Success (REJECT DATA UPDATE) NEW ID : ${uploadResult.data}`,
          );
        } else {
          Alert.alert(
            'WIR Upload Error',
            `ID : ${wirData.Id} Failed To Upload (Fresh Entry)`,
          );
        }

        uploadResult = await WirUploadService.UploadWIRApproval(
          wirData,
          SessionData,
        );
        if (uploadResult.success) {
          console.log(
            `WIR ID : ${wirData.Id} Success (Approval WIR Entry) NEW ID : ${uploadResult.data}`,
          );
          let deleteResult = await SqliteHelper.deleteWIR(wirData.Id);
        } else {
          Alert.alert(
            'Upload Error',
            `ID : ${wirData.Id} Failed To Upload (Fresh Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('Upload Error', `${error.message.toString()}`);
    });
}
//  Uploading Fresh Entry BY SQH additional Requirement for dqh role
async function UploadWIRApprovalsSQH(SessionData) {
  return await SqliteHelper.getWirList(
    ` ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.DOWNLOADED_SQH}' AND IsRejected > -1 `,
  )
    .then(async data => {
      for (const wirData of data) {
        let uploadResult = await WirUploadService.UploadRejectedWIRDetails(
          wirData,
          SessionData,
          'reject',
        );
        if (uploadResult.success) {
          console.log(
            `WIR ID : ${wirData.Id} Success (REJECT DATA UPDATE) NEW ID : ${uploadResult.data}`,
          );
        } else {
          Alert.alert(
            'WIR Upload Error',
            `ID : ${wirData.Id} Failed To Upload (Fresh Entry)`,
          );
        }

        uploadResult = await WirUploadService.UploadWIRApprovalSQH(
          wirData,
          SessionData,
        );
        if (uploadResult.success) {
          console.log(
            `WIR ID : ${wirData.Id} Success (Approval WIR Entry) NEW ID : ${uploadResult.data}`,
          );
          let deleteResult = await SqliteHelper.deleteWIR(wirData.Id);
        } else {
          Alert.alert(
            'Upload Error',
            `ID : ${wirData.Id} Failed To Upload (Fresh Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('Upload Error', `${error.message.toString()}`);
    });
}

async function UploadWIRIgnoreSQH(SessionData) {
  try {
    const tempData = await SqliteHelper.getWirList(
      `ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.DOWNLOADED_SQH}' AND IsRejected == -2`,
    );

    const onlineDataIds = tempData.map(item => item.OnlineDataId);

    if (onlineDataIds?.length === 0) {
      return;
    }

    const uploadResult = await WirUploadService.UploadIgonreWIRSQH(
      onlineDataIds,
    );

    if (uploadResult.success) {
      for (const wirData of tempData) {
        await SqliteHelper.deleteWIR(wirData.Id);
      }
      console.log(
        `WIR IDs: ${onlineDataIds.join(
          ', ',
        )} Success (Ignore WIR updated) NEW ID: ${uploadResult.data}`,
      );
    } else {
      Alert.alert(
        'WIR Ignore Upload Error',
        `IDs: ${onlineDataIds.join(', ')} Failed To Upload (Fresh Entry)`,
      );
    }

    return true;
  } catch (error) {
    console.error('An error occurred during WIR upload:', error);
    Alert.alert(
      'Error',
      'An unexpected error occurred. Please try again later.',
    );
    return false;
  }
}

//  Uploading Fresh Entry BY PMC User
async function UploadNCList(SessionData) {
  return await SqliteHelper.getNcList(
    ` ENTRY_TYPE = '${Enums.NC_ENTRY_TYPE.OFFLINE_ENTRY}' `,
  )
    .then(async data => {
      for (const ncData of data) {
        let uploadResult = await NcUploadService.UploadNCDetails(
          ncData,
          SessionData,
        );
        if (uploadResult.success) {
          console.log(`NC ID : ${ncData.Id} Success (Fresh Entry)`);
          let deleteResult = await SqliteHelper.deleteNC(ncData.Id);
        } else {
          Alert.alert(
            'Upload Error',
            `ID : ${ncData.Id} Failed To Upload (Fresh Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('Upload Error', `${error.message.toString()}`);
    });
}

//  Uploading Entry Updated By Contractor
async function UploadContractorDetails(SessionData) {
  const sqlFilter = ` ENTRY_TYPE IN ('${Enums.NC_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}', '${Enums.NC_ENTRY_TYPE.REJECTED_CONTRACTOR}') AND RootCause != '' AND ReFixed=1 `;
  return await SqliteHelper.getNcList(sqlFilter)
    .then(async data => {
      for (const ncData of data) {
        let uploadResult = await NcUploadService.UploadContractorDetails(
          ncData,
          SessionData,
        );
        if (uploadResult.success) {
          console.log(`NC ID : ${ncData.Id} Success (Contractor Remarks)`);
          let deleteResult = await SqliteHelper.deleteNC(ncData.Id);
        } else {
          Alert.alert(
            'Upload Error',
            `ID : ${ncData.Id} Failed To Upload (Contractor Remarks)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('Upload Error', `${error.message.toString()}`);
    });
}

//  Uploading Entry Updated By Contractor
async function UploadPMCheckFailedContractorDetails(SessionData) {
  const sqlFilter = ` ENTRY_TYPE IN ('${Enums.PMCHECKFAIL_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}', '${Enums.PMCHECKFAIL_ENTRY_TYPE.REJECTED_CONTRACTOR}') AND RootCause != '' AND ReFixed=1 `;
  return await SqliteHelper.getPmcheckFailedList(sqlFilter)
    .then(async data => {
      for (const ncData of data) {
        let uploadResult =
          await PMCheckFailedUploadService.UploadContractorDetailsForPMCheckFailed(
            ncData,
            SessionData,
          );
        if (uploadResult.success) {
          console.log(`NC ID : ${ncData.Id} Success (Contractor Remarks)`);
          let deleteResult = await SqliteHelper.deletePmcheckFailed(ncData.Id);
        } else {
          Alert.alert(
            'Upload Error',
            `ID : ${ncData.Id} Failed To Upload (Contractor Remarks)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('Upload Error', `${error.message.toString()}`);
    });
}

//  Uploading Entry Approved By PMC User
async function UploadPMCApproval(SessionData) {
  return await SqliteHelper.getNcList(
    ` ENTRY_TYPE = '${Enums.NC_ENTRY_TYPE.DOWNLOADED_PMC}' AND FinalStatus > -1 `,
  )
    .then(async data => {
      for (const ncData of data) {
        let uploadResult = await NcUploadService.UploadPMCApproval(
          ncData,
          SessionData,
        );

        if (uploadResult.success) {
          console.log(`NC ID : ${ncData.Id} Success (PMC Approval)`);
          let deleteResult = await SqliteHelper.deleteNC(ncData.Id);
        } else {
          if (
            uploadResult.errorMessage == 'This NC has already been approved.'
          ) {
            Alert.alert(
              'Upload Error',
              `NC has already been approved Please refresh data from main menu...  (PMC Approval)`,
            );
          } else {
            Alert.alert(
              'Upload Error',
              `ID : ${ncData.Id} Failed To Upload (PMC Approval)`,
            );
          }
        }
      }
    })
    .catch(error => {
      Alert.alert('Upload Error', `${error.message.toString()}`);
    });
}

//  Uploading Entry Approved By QA
async function UploadQualityApproval(SessionData) {
  return await SqliteHelper.getNcList(
    ` ENTRY_TYPE = '${Enums.NC_ENTRY_TYPE.QA_APPROVAL_PENDING}' AND IsQAApproved > -1 `,
  )
    .then(async data => {
      for (const ncData of data) {
        let uploadResult = await NcUploadService.UploadQualityApproval(ncData);

        if (uploadResult.success) {
          console.log(`NC ID : ${ncData.Id} Success (Quality Approval)`);
          let deleteResult = await SqliteHelper.deleteNC(ncData.Id);
        } else {
          Alert.alert(
            'Upload Error',
            `ID : ${ncData.Id} Failed To Upload (Quality Approval)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('Upload Error', `${error.message.toString()}`);
    });
}

//  Uploading Entry Approved By PMC User
async function UploadPMCheckFailedPMCApproval(SessionData) {
  return await SqliteHelper.getPmcheckFailedList(
    ` ENTRY_TYPE = '${Enums.PMCHECKFAIL_ENTRY_TYPE.DOWNLOADED_PMC}' AND FinalStatus > -1 `,
  )
    .then(async data => {
      for (const ncData of data) {
        let uploadResult =
          await PMCheckFailedUploadService.UploadPMCApprovalForPMCheckFailed(
            ncData,
            SessionData,
          );
        console.log('ssss', uploadResult);
        if (uploadResult.success) {
          console.log(`NC ID : ${ncData.Id} Success (PMC Approval)`);
          let deleteResult = await SqliteHelper.deletePmcheckFailed(ncData.Id);
        } else {
          Alert.alert(
            'Upload Error',
            `ID : ${ncData.Id} Failed To Upload (PMCs Approval)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('Upload Error', `${error.message.toString()}`);
    });
}

//  Uploading Fresh Entry By PMC
async function UploadPMCCheckList(SessionData) {
  return await SqliteHelper.getPMCheckList(
    ` ENTRY_TYPE = '${Enums.PMCHECK_ENTRY_TYPE.OFFLINE_ENTRY}' `,
  )
    .then(async data => {
      for (const pmcheckData of data) {
        let uploadResult = await PMCheckUploadService.UploadPMCheck(
          pmcheckData,
          SessionData,
        );

        if (uploadResult.success) {
          console.log(
            `PMCeck ID : ${pmcheckData.Id} Success (Fresh PMCeck Entry) NEW ID : ${uploadResult.data}`,
          );
          let deleteResult = await SqliteHelper.deletePMCheck(pmcheckData.Id);
        } else {
          Alert.alert(
            'PMCeck Upload Error',
            `ID : ${pmcheckData.Id} Failed To Upload (PMCeck Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('PMCeck Upload Error', `${error.message.toString()}`);
    });
}

//  Uploading Fresh Entry By PMC For CCCheck
async function UploadCCCCheckList(SessionData) {
  return await SqliteHelper.getCCCheckList(
    ` ENTRY_TYPE = '${Enums.CCCHECK_ENTRY_TYPE.OFFLINE_ENTRY}' `,
  )
    .then(async data => {
      for (const cccheckData of data) {
        let uploadResult = await CCCheckUploadService.UploadCCCheck(
          cccheckData,
          SessionData,
        );

        if (uploadResult.success) {
          console.log(
            `CCCheck ID : ${cccheckData.Id} Success (Fresh CCCheck Entry) NEW ID : ${uploadResult.data}`,
          );
          let deleteResult = await SqliteHelper.deleteCCCheck(cccheckData.Id);
        } else {
          Alert.alert(
            'CCCheck Upload Error',
            `ID : ${cccheckData.Id} Failed To Upload (CCCheck Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('CCCheck Upload Error', `${error.message.toString()}`);
    });
}

//  Uploading Fresh Entry By PMC For PDCheck
async function UploadPDCCheckList(SessionData) {
  return await SqliteHelper.getPDCheckList(
    ` ENTRY_TYPE = '${Enums.PDCHECK_ENTRY_TYPE.OFFLINE_ENTRY}' `,
  )
    .then(async data => {
      for (const pdcheckData of data) {
        let uploadResult = await PDCheckUploadService.UploadPDCheck(
          pdcheckData,
          SessionData,
        );

        if (uploadResult.success) {
          console.log(
            `PDCheck ID : ${pdcheckData.Id} Success (Fresh PDCheck Entry) NEW ID : ${uploadResult.data}`,
          );
          let deleteResult = await SqliteHelper.deletePDCheck(pdcheckData.Id);
        } else {
          Alert.alert(
            'PDCheck Upload Error',
            `ID : ${pdcheckData.Id} Failed To Upload (PDCheck Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('PDCheck Upload Error', `${error.message.toString()}`);
    });
}

async function UploadRHCCheckList(SessionData) {
  return await SqliteHelper.getRHCheckList(
    ` ENTRY_TYPE = '${Enums.RHCHECK_ENTRY_TYPE.OFFLINE_ENTRY}' `,
  )
    .then(async data => {
      for (const rhcheckData of data) {
        let uploadResult = await RHCheckUploadService.UploadRHCheck(
          rhcheckData,
          SessionData,
        );

        if (uploadResult.success) {
          console.log(
            `RHCheck ID : ${rhcheckData.Id} Success (Fresh RHCheck Entry) NEW ID : ${uploadResult.data}`,
          );
          let deleteResult = await SqliteHelper.deleteRHCheck(rhcheckData.Id);
        } else {
          Alert.alert(
            'RHCheck Upload Error',
            `ID : ${rhcheckData.Id} Failed To Upload (RHCheck Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('RHCheck Upload Error', `${error.message.toString()}`);
    });
}
//  Uploading Fresh Entry By PMC
async function UploadZCEOCheckList(SessionData) {
  return await SqliteHelper.getZCEOCheckList(
    ` ENTRY_TYPE = '${Enums.ZCEOCHECK_ENTRY_TYPE.OFFLINE_ENTRY}' `,
  )
    .then(async data => {
      for (const zceocheckData of data) {
        let uploadResult = await ZCEOCheckUploadService.UploadZCEOCheck(
          zceocheckData,
          SessionData,
        );

        if (uploadResult.success) {
          console.log(
            `RHCheck ID : ${zceocheckData.Id} Success (Fresh RHCheck Entry) NEW ID : ${uploadResult.data}`,
          );
          let deleteResult = await SqliteHelper.deleteZCEOCheck(
            zceocheckData.Id,
          );
        } else {
          Alert.alert(
            'RHCheck Upload Error',
            `ID : ${zceocheckData.Id} Failed To Upload (RHCheck Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('RHCheck Upload Error', `${error.message.toString()}`);
    });
}

//  Uploading Fresh Entry By PMC
async function UploadArchitectQHourList(SessionData) {
  return await SqliteHelper.getArchitectQHourList(
    ` ENTRY_TYPE = '${Enums.PMCHECK_ENTRY_TYPE.OFFLINE_ENTRY}' `,
  )
    .then(async data => {
      for (const qhourData of data) {
        let uploadResult = await ArchitectQHourUpload.UploadArchitectQHour(
          qhourData,
          SessionData,
        );

        if (uploadResult.success) {
          console.log(
            `ArchitectQHour ID : ${qhourData.Id} Success (Fresh ArchitectQHour Entry) NEW ID : ${uploadResult.data}`,
          );
          let deleteResult = await SqliteHelper.deleteArchitectQHour(
            qhourData.Id,
          );
        } else {
          Alert.alert(
            'ArchitectQHour Upload Error',
            `ID : ${qhourData.Id} Failed To Upload (ArchitectQHour Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('ArchitectQHour Upload Error', `${error.message.toString()}`);
    });
}

//  Uploading Fresh Entry By PMC
async function UploadOHCheckList(SessionData) {
  return await SqliteHelper.getOHCheckList(
    ` ENTRY_TYPE = '${Enums.OHCHECK_ENTRY_TYPE.OFFLINE_ENTRY}' `,
  )
    .then(async data => {
      for (const ohCheckData of data) {
        let uploadResult = await OHCheckUploadService.UploadOHCheck(
          ohCheckData,
          SessionData,
        );

        if (uploadResult.success) {
          console.log(
            `OH Check ID : ${ohCheckData.Id} Success (Fresh  OH Check Entry) NEW ID : ${uploadResult.data}`,
          );
          let deleteResult = await SqliteHelper.deleteOHCheck(ohCheckData.Id);
        } else {
          Alert.alert(
            'OH Check Upload Error',
            `ID : ${ohCheckData.Id} Failed To Upload (OH Check Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('PMCeck Upload Error', `${error.message.toString()}`);
    });
}

//  Uploading Fresh Entry By PMC
async function UploadCHCheckList(SessionData) {
  return await SqliteHelper.getCHCheckList(
    ` ENTRY_TYPE = '${Enums.CHCHECK_ENTRY_TYPE.OFFLINE_ENTRY}' `,
  )
    .then(async data => {
      for (const chCheckData of data) {
        let uploadResult = await CHCheckUploadService.UploadCHCheck(
          chCheckData,
          SessionData,
        );

        if (uploadResult.success) {
          console.log(
            `CH Check ID : ${chCheckData.Id} Success (Fresh  CH Check Entry) NEW ID : ${uploadResult.data}`,
          );
          let deleteResult = await SqliteHelper.deleteCHCheck(chCheckData.Id);
        } else {
          Alert.alert(
            'CH Check Upload Error',
            `ID : ${chCheckData.Id} Failed To Upload (CH Check Entry)`,
          );
        }
      }
    })
    .catch(error => {
      Alert.alert('PMCeck Upload Error', `${error.message.toString()}`);
    });
}
