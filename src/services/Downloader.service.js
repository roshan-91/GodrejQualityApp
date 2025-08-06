import * as SuggestionService from './Suggestion.service';
import {Alert} from 'react-native';
import {GetData} from './../store/LocalStorage';
import Enums from './../constants/Enums';
import * as NcDownloader from './NcDownload.service';
import * as PMCheckFailedDownloader from './PMCheckFailedDownload.service';
import * as WirDownloader from './WirDownload.service';
import * as StructuralRepoDownloader from './StruRepoDownload.services';
import * as AuditDownloader from './AuditDownload.service';
import * as SnaggingDownloader from './SnaggingDownload.service';
import * as SqliteHelper from '../utils/localStorage/sqlite.utils';
import * as StruRepoHelper from '../utils/localStorage/strRepo_local';
import * as DateHelper from './../utils/datetime.utils';
import * as TestRepoMaterial from '../services/TestRepoDownload.services';
import {handleError} from '../utils/flashMsg';

export async function DownloadTestRepoData() {
  try {
    const sessionData = await GetData('session');

    /* =========  Download Data If   User contractor   ========= */
    if (sessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
      await pendingContractorTestRepo();
    }

    /* =========  Download Data If PMC User   ========= */
    if (
      sessionData.Category === Enums.USER_TYPE.Employee ||
      sessionData.Category === Enums.USER_TYPE.PMC
    ) {
      await pendingGPLTestRepo();
    }
  } catch (e) {
    console.log('========= eerrr', e);
  }
}

async function pendingContractorTestRepo() {
  const testRepoReqResult =
    await TestRepoMaterial.downloadContractorRejectesTestRepo();
  if (testRepoReqResult.success == false) {
    Alert.alert(
      'Failed Test Repo contractor rejcted',
      ' ' + testRepoReqResult.errorMessage,
    );
    return;
  }

  for (var i = 0; i < testRepoReqResult.testRepoData.length; i++) {
    let item = testRepoReqResult.testRepoData[i];

    const sqliteData = {
      OnlineDataId: item.testRepositoryId,
      MaterialName: item.material ?? '',
      BrandName: item.brandName ?? '',
      BrandApprovedId: item.BrandApprovedId ? 1 : 0,
      TestTypeId: item.testType ?? 0,
      ProcurmentName: item.procurementBy ?? '',
      Contractor: item.contractorName ?? '',
      WorkOrder: item.workOrder ?? '',
      TestChild: item.testNames,
      ProjectName: item.projectName ?? '',
      SupplierName: item.supplier ?? '',
      MaterialClass: item.materialClass ?? '',
      Grade: item.grade ?? '',
      Quantity: item.quantity ?? '',
      ImagePath1: '',
      ImagePath2: '',
      ImagePath3: '',
    };

    await SqliteHelper.downloadPendingTestRepoGPL(
      sqliteData,
      Enums.TESTREPO_ENTRY_TYPE.REJECTED_CONTRACTOR,
    ).then(async result => {
      let masterID = result.insertId;

      for (let i = 0; i < sqliteData.TestChild.length; i++) {
        const childItem = sqliteData.TestChild[i];
        const items = {
          TestName: childItem.name,
          TestValue: childItem.value,
          TestResult: childItem.result,
          TestRemark: childItem.remark,
        };
        await SqliteHelper.saveTestResult(items, masterID);
      }
    });
  }
}
async function pendingGPLTestRepo() {
  const testRepoReqResult = await TestRepoMaterial.downloadGPLPendingTestRepo();
  if (testRepoReqResult.success == false) {
    Alert.alert(
      'Failed Test Repo GPL Pending',
      ' ' + testRepoReqResult.errorMessage,
    );
    return;
  }

  for (var i = 0; i < testRepoReqResult.testRepoData.length; i++) {
    let item = testRepoReqResult.testRepoData[i];

    const sqliteData = {
      OnlineDataId: item.testRepositoryId,
      MaterialName: item.material ?? '',
      BrandName: item.brandName ?? '',
      BrandApprovedId: item.BrandApprovedId ? 1 : 0,
      TestTypeId: item.testType ?? 0,
      ProcurmentName: item.procurementBy ?? '',
      Contractor: item.contractorName ?? '',
      WorkOrder: item.workOrder ?? '',
      TestChild: item.testNames,
      ProjectName: item.projectName ?? '',
      SupplierName: item.supplier ?? '',
      MaterialClass: item.materialClass ?? '',
      Grade: item.grade ?? '',
      Quantity: item.quantity ?? '',
      ImagePath1: '',
      ImagePath2: '',
      ImagePath3: '',
    };

    await SqliteHelper.downloadPendingTestRepoGPL(
      sqliteData,
      Enums.TESTREPO_ENTRY_TYPE.DOWNLOADED_PMC,
    ).then(async result => {
      let masterID = result.insertId;

      for (let i = 0; i < sqliteData.TestChild.length; i++) {
        const childItem = sqliteData.TestChild[i];
        const items = {
          TestName: childItem.name,
          TestValue: childItem.value,
          TestResult: childItem.result,
          TestRemark: childItem.remark,
        };
        await SqliteHelper.saveTestResult(items, masterID);
      }
    });
  }
}

export async function DownloadStruRepoData() {
  const sessionData = await GetData('session');

  /* =========  Download Data If   User   ========= */
  if (
    sessionData.Category === Enums.USER_TYPE.Employee &&
    sessionData.UserRole === Enums.EMPLOYEE_ROlE.CONSULTANT
  ) {
    await approveRejectFunctionDownloadConsultant();
  }

  /* =========  Download Data If PMC User   ========= */
  if (
    sessionData.Category === Enums.USER_TYPE.Employee ||
    sessionData.Category === Enums.USER_TYPE.PMC
  ) {
    await pendingGPLStrRepo();
    await rejectedStrRepoGPL();
  }

  async function rejectedStrRepoGPL() {
    const strRepoRejectDownloadGPL =
      await StructuralRepoDownloader.downloadStrRepoRejectedForGPL();

    if (strRepoRejectDownloadGPL.success === false) {
      Alert.alert(
        'Str Repo Download Failed',
        'Failed TO Download Str Repo Fresh Details : ' +
          strRepoRejectDownloadGPL.errorMessage,
      );
      return;
    }

    for (
      let index = 0;
      index < strRepoRejectDownloadGPL.wirData.length;
      index++
    ) {
      _data = strRepoRejectDownloadGPL.wirData[index];
      const wirData = {
        ProjectID: _data.projectId,
        ProjectName: _data.projectName,
        PhaseId: _data.phaseId,
        PhaseName: _data.phaseName,
        TowerId: _data.towerId,
        TowerName: _data.towerName,
        FloorId: _data.floorId,
        FloorName: _data.floorName,
        FlatId: _data.flatId,
        FlatNo: _data.flatName,
        MasterLocationId: 0, //_data.locationId,
        MasterLocation: _data.locationName + '',
        ContractorId: _data.consultantId,
        ContractorName: _data.consultant,
        ActivityId: _data.activityId,
        ActivityName: _data.activityName,
        EntryDate: _data.insertedOn,
        OnlineId: _data.structuralId,
        CheckListData: _data.structuralReportChecklist,
        TowerInchargeId: _data.towerInchargeId,
        TowerInchargeName: _data.towerIncharge,
        // EntryDate: DateHelper.ConvertToUserFormat(_data.insertedOn),
        EntryDate: '--',
      };
      await StruRepoHelper.saveOnlineStruRepoForGPL(
        wirData,
        Enums.STRUCTURAL_REPO_ENTRY_TYPE.DOWNLOADED_REJECTED_GPL,
      )
        .then(result => {
          console.log(
            'Saved Str Repo [For Rejected] : ',
            wirData.OnlineId,
            result.insertId,
          );
        })
        .catch(error => {
          console.log('errrrr', error);
          // Alert.alert('Error', 'WIR Save Error');
        });
    }
  }
}

async function pendingGPLStrRepo() {
  const wirRequestResult =
    await StructuralRepoDownloader.downloadStrRepoForGPL();

  if (wirRequestResult.success === false) {
    Alert.alert(
      'WIR Download Failed',
      'Failed TO Download WIR Fresh Details : ' + wirRequestResult.errorMessage,
    );
    return;
  }
  //wirRequestResult.wirData.forEach(async (_data) => {
  for (let index = 0; index < wirRequestResult?.wirData?.length; index++) {
    _data = wirRequestResult.wirData[index];
    const wirData = {
      ProjectID: _data.projectId,
      ProjectName: _data.projectName,
      PhaseId: _data.phaseId,
      PhaseName: _data.phaseName,
      TowerId: _data.towerId,
      TowerName: _data.towerName,
      FloorId: _data.floorId,
      FloorName: _data.floorName,
      FlatId: _data.flatId,
      FlatNo: _data.flatName,
      MasterLocationId: 0, //_data.locationId,
      MasterLocation: _data.locationName + '',
      ContractorId: _data.consultantId,
      ContractorName: _data.consultant,
      ActivityId: _data.activityId,
      ActivityName: _data.activityName,
      EntryDate: _data.insertedOn,
      OnlineId: _data.structuralId,
      CheckListData: _data.structuralReportChecklist,
      TowerInchargeId: _data.towerInchargeId,
      TowerInchargeName: _data.towerIncharge,
      // EntryDate: DateHelper.ConvertToUserFormat(_data.insertedOn),
      EntryDate: '--',
    };
    await StruRepoHelper.saveOnlineStruRepoForGPL(
      wirData,
      Enums.STRUCTURAL_REPO_ENTRY_TYPE.DOWNLOADED_PENDING_GPL,
    )
      .then(result => {
        console.log(
          'Saved Str Repo [For compliance] : ',
          wirData.OnlineId,
          result.insertId,
        );
      })
      .catch(error => {
        console.log('errrrr', error);
        // Alert.alert('Error', 'WIR Save Error');
      });
  }
}

async function approveRejectFunctionDownloadConsultant() {
  const wirRequestResult =
    await StructuralRepoDownloader.downloadStrRepoForApproval();

  if (wirRequestResult.success === false) {
    Alert.alert(
      'Str Repo Download Failed',
      'Failed TO Download Str Repo Details : ' + wirRequestResult.errorMessage,
    );
    return;
  }
  //wirRequestResult.wirData.forEach(async (_data) => {
  for (let index = 0; index < wirRequestResult.wirData.length; index++) {
    _data = wirRequestResult.wirData[index];
    const wirData = {
      ProjectID: _data.projectId,
      ProjectName: _data.projectName,
      PhaseId: _data.phaseId,
      PhaseName: _data.phaseName,
      TowerId: _data.towerId,
      TowerName: _data.towerName,
      FloorId: _data.floorId,
      FloorName: _data.floorName,
      FlatId: _data.flatId,
      FlatNo: _data.flatName,
      MasterLocationId: 0, //_data.locationId,
      MasterLocation: _data.locationName + '',
      ContractorId: _data.consultantId,
      ContractorName: _data.consultant,
      ActivityId: _data.activityId,
      ActivityName: _data.activityName,
      EntryDate: _data.insertedOn,
      OnlineId: _data.structuralId,
      CheckListData: _data.structuralReportChecklist,
      TowerInchargeId: _data.towerInchargeId,
      TowerInchargeName: _data.towerIncharge,
      // EntryDate: DateHelper.ConvertToUserFormat(_data.insertedOn),
      EntryDate: '--',
    };
    console.log('asldfkj');
    await StruRepoHelper.saveOnlineStruRepoForGPL(
      wirData,
      Enums.STRUCTURAL_REPO_ENTRY_TYPE.DOWNLOADED_CONSULTANT,
    )
      .then(result => {
        console.log(
          'Saved WIR [Quality - QA Approval] : ',
          wirData.OnlineId,
          result.insertId,
        );
      })
      .catch(error => {
        console.log('ERROR Saved WIR [Quality] : ', error);
        Alert.alert('Str Repo Save Error', error.toString());
      });
  }
}

export async function DownloadNCData() {
  const sessionData = await GetData('session');
  console.log('Downloading NC Data Started--');
  /* =========  Download Data If Contractor User   ========= */
  if (sessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
    //  Downloading Pending Compliance NC List For Contractor
    let ncRequestResult = await NcDownloader.downloadNCDetailsForContractor();
    if (ncRequestResult.success === false) {
      Alert.alert(
        'NC Download Failed',
        'Failed TO Download NC Details : ' + ncRequestResult.errorMessage,
      );
      return;
    }

    //ncRequestResult.ncData.forEach(async (_data) => {
    for (let index = 0; index < ncRequestResult.ncData.length; index++) {
      _data = ncRequestResult.ncData[index];

      if (_data.status != 1) {
        //  If Status is 1 Then Means It Is Fresh Entry, Otherwise It Can Be Rejected Entry
        continue;
      }
      const ncData = {
        ProjectID: _data.projectId,
        ProjectName: _data.projectName + '',
        PhaseId: _data.phaseId,
        PhaseName: _data.phaseName + '',
        TowerId: _data.towerId,
        TowerName: _data.towerName + '',
        FloorId: _data.floorId,
        FloorName: _data.floorName + '',
        FlatId: _data.flatId,
        FlatNo: _data.flatName,
        MasterLocationId: 0, //,_data.locationId,
        MasterLocation: _data.locationDesc + '',
        ContractorId: _data.contractorId,
        ContractorName: _data.contractorName + '',
        ActivityId: _data.activityId,
        ActivityName: _data.activityNCName + '',
        TowerInchargeId: _data.towerInchargeId,
        TowerInchargeName: _data.towerIncharge + '',
        NCId: _data.ncId,
        NCName: _data.ncName + '',
        SeverityId: _data.severityofNCId,
        SeverityName: _data.severityNCName + '',
        NatureOfOccurrenceId: _data.occuranceId,
        NatureOfOccurrenceName: _data.occuranceName + '',
        NCComments: _data.comments,
        ClosureDate: _data.closerDate,
        ImagePath: _data.imagePath1,
        ImagePath2: _data.imagePath2,
        ImagePath3: _data.imagePath3,
        ImagePathContractor: _data.compliancePath1,
        ImagePathContractor2: _data.compliancePath2,
        ImagePathContractor3: _data.compliancePath3,
        OnlineId: _data.ncRecordId,
        InsertedOn: DateHelper.ConvertToUserFormat(_data.insertedOn),
      };

      await SqliteHelper.saveOnlineNCForContractor(ncData)
        .then(result => {
          console.log(
            'NC Saved For Contractor',
            ncData.OnlineId,
            result.insertId,
          );
        })
        .catch(error => {
          Alert.alert('NC Save Error', error.toString());
        });
    }
    ncRequestResult = undefined;

    //  Downloading Rejected Compliance List For Contractor
    ncRequestResult = await NcDownloader.downloadRejectedNCForContractor();
    if (ncRequestResult.success === false) {
      Alert.alert(
        'NC Download Failed',
        'Failed TO Download NC Details : ' + ncRequestResult.errorMessage,
      );
      return;
    }

    //ncRequestResult.ncData.forEach(async (_data) => {
    for (let index = 0; index < ncRequestResult?.ncData?.length; index++) {
      _data = ncRequestResult.ncData[index];
      const ncData = {
        ProjectID: _data.projectId,
        ProjectName: _data.projectName,
        PhaseId: _data.phaseId,
        PhaseName: _data.phaseName,
        TowerId: _data.towerId,
        TowerName: _data.towerName,
        FloorId: _data.floorId,
        FloorName: _data.floorName,
        FlatId: _data.flatId,
        FlatNo: _data.flatName,
        MasterLocationId: 0, //,_data.locationId,
        MasterLocation: _data.locationDesc + '',
        ContractorId: _data.contractorId,
        ContractorName: _data.contractorName,
        ActivityId: _data.activityId,
        ActivityName: _data.activityNCName,
        TowerInchargeId: _data.towerInchargeId,
        TowerInchargeName: _data.towerIncharge + '',
        NCId: _data.ncId,
        NCName: _data.ncName,
        SeverityId: _data.severityofNCId,
        SeverityName: _data.severityNCName,
        NatureOfOccurrenceId: _data.occuranceId,
        NatureOfOccurrenceName: _data.occuranceName,
        NCComments: _data.comments,
        ClosureDate: _data.closerDate,
        RootCause: _data.rootCause,
        CorrectiveAction: _data.correctiveAction,
        PreventiveAction: _data.prventiveAction,
        ImagePath: _data.imagePath1,
        ImagePath2: _data.imagePath2,
        ImagePath3: _data.imagePath3,
        ImagePathContractor: _data.compliancePath1,
        ImagePathContractor2: _data.compliancePath2,
        ImagePathContractor3: _data.compliancePath3,
        OnlineId: _data.ncRecordId,
        RejectionReason: _data.reason,
        InsertedOn: DateHelper.ConvertToUserFormat(_data.insertedOn),
      };
      await SqliteHelper.saveRejectedNCForContractor(ncData)
        .then(result => {
          console.log('NC Saved Rejected ', ncData.OnlineId, result.insertId);
        })
        .catch(error => {
          Alert.alert('Rejected NC Save Error', error.toString());
        });
    }
  }

  /* =========  Download Data If QA User   ========= */
  if (sessionData.Category === Enums.USER_TYPE.QualityTeam) {
    //  Downloading Pending QA NC List For QA Team
    let ncRequestResult = await NcDownloader.downloadNCDetailsForQAApproval();
    if (ncRequestResult.success === false) {
      Alert.alert(
        'NC Download Failed',
        'Failed To Download NC Details : ' + ncRequestResult.errorMessage,
      );
      return;
    }
    console.log(ncRequestResult.ncData.length + ' Total Recors');
    //ncRequestResult.ncData.forEach(async (_data) => {
    for (let index = 0; index < ncRequestResult.ncData.length; index++) {
      _data = ncRequestResult.ncData[index];

      const ncData = {
        ProjectID: _data.projectId,
        ProjectName: _data.projectName + '',
        PhaseId: _data.phaseId,
        PhaseName: _data.phaseName + '',
        TowerId: _data.towerId,
        TowerName: _data.towerName + '',
        FloorId: _data.floorId,
        FloorName: _data.floorName + '',
        FlatId: _data.flatId,
        FlatNo: _data.flatName,
        MasterLocationId: 0, //,_data.locationId,
        MasterLocation: _data.locationDesc + '',
        ContractorId: _data.contractorId,
        ContractorName: _data.contractorName + '',
        ActivityId: _data.activityId,
        ActivityName: _data.activityNCName + '',
        TowerInchargeId: _data.towerInchargeId,
        TowerInchargeName: _data.towerIncharge + '',
        NCId: _data.ncId,
        NCName: _data.ncName + '',
        SeverityId: _data.severityofNCId,
        SeverityName: _data.severityNCName + '',
        NatureOfOccurrenceId: _data.occuranceId,
        NatureOfOccurrenceName: _data.occuranceName + '',
        NCComments: _data.comments,
        ClosureDate: _data.closerDate,
        ImagePath: _data.imagePath1,
        ImagePath2: _data.imagePath2,
        ImagePath3: _data.imagePath3,
        ImagePathContractor: _data.compliancePath1,
        ImagePathContractor2: _data.compliancePath2,
        ImagePathContractor3: _data.compliancePath3,
        OnlineId: _data.ncRecordId,
        InsertedOn: DateHelper.ConvertToUserFormat(_data.insertedOn),
      };

      await SqliteHelper.saveOnlineNCForQAApprovalPending(ncData)
        .then(result => {
          console.log('NC Saved For QA', ncData.OnlineId, result.insertId);
        })
        .catch(error => {
          Alert.alert('NC Save Error', error.toString());
        });
    }
    ncRequestResult = undefined;
  }

  /* =========  Download Data If PMC User   ========= */
  if (
    sessionData.Category === Enums.USER_TYPE.Employee ||
    sessionData.Category === Enums.USER_TYPE.PMC
  ) {
    const ncRequestResult = await NcDownloader.downloadNCDetailsForPMC();
    if (ncRequestResult.success === false) {
      Alert.alert(
        'NC Download Failed',
        'Failed TO Download NC Details : ' + ncRequestResult.errorMessage,
      );
      return;
    }
    //ncRequestResult.ncData.forEach(async (_data) => {
    for (let index = 0; index < ncRequestResult.ncData.length; index++) {
      _data = ncRequestResult.ncData[index];
      const ncData = {
        ProjectID: _data.projectId,
        ProjectName: _data.projectName,
        PhaseId: _data.phaseId,
        PhaseName: _data.phaseName,
        TowerId: _data.towerId,
        TowerName: _data.towerName,
        FloorId: _data.floorId,
        FloorName: _data.floorName,
        FlatId: _data.flatId,
        FlatNo: _data.flatName,
        MasterLocationId: 0, //,_data.locationId,
        MasterLocation: _data.locationDesc + '',
        ContractorId: _data.contractorId,
        ContractorName: _data.contractorName,
        ActivityId: _data.activityId,
        ActivityName: _data.activityNCName,
        TowerInchargeId: _data.towerInchargeId,
        TowerInchargeName: _data.towerIncharge + '',
        NCId: _data.ncId,
        NCName: _data.ncName,
        SeverityId: _data.severityofNCId,
        SeverityName: _data.severityNCName,
        NatureOfOccurrenceId: _data.occuranceId,
        NatureOfOccurrenceName: _data.occuranceName,
        NCComments: _data.comments,
        ClosureDate: _data.closerDate,
        RootCause: _data.rootCause,
        CorrectiveAction: _data.correctiveAction,
        PreventiveAction: _data.prventiveAction,
        ImagePath: _data.imagePath1,
        ImagePath2: _data.imagePath2,
        ImagePath3: _data.imagePath3,
        ImagePathContractor: _data.compliancePath1,
        ImagePathContractor2: _data.compliancePath2,
        ImagePathContractor3: _data.compliancePath3,
        OnlineId: _data.ncRecordId,
        InsertedOn: DateHelper.ConvertToUserFormat(_data.insertedOn),
      };
      await SqliteHelper.saveOnlineNCForPMC(ncData)
        .then(result => {
          console.log('NC Saved For PMC', ncData.OnlineId, result.insertId);
        })
        .catch(error => {
          Alert.alert('NC Save Error', error.toString());
        });
    }
  }
  console.log('Downloading NC Data Complete.');
}

export async function DownloadWIRData() {
  const sessionData = await GetData('session');
  console.log('Downloading WIR Data Started');
  /* =========  Download Data If Contractor User   ========= */
  if (sessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
    // DOWNLOAD Rejected WIR Details For Contractor
    const wirRequestResult =
      await WirDownloader.downloadRejectedWIRForContractor();
    if (wirRequestResult.success === false) {
      Alert.alert(
        'WIR Download Failed',
        'Failed TO Download WIR Rejection Details : ' +
          wirRequestResult.errorMessage,
      );
      return;
    }
    //wirRequestResult.wirData.forEach(async (_data) => {
    for (let index = 0; index < wirRequestResult.wirData.length; index++) {
      _data = wirRequestResult.wirData[index];
      const wirData = {
        ProjectID: _data.projectId,
        ProjectName: _data.projectName,
        PhaseId: _data.phaseId,
        PhaseName: _data.phaseName,
        TowerId: _data.towerId,
        TowerName: _data.towerName,
        FloorId: _data.floorId,
        FloorName: _data.floorName,
        FlatId: _data.flatId,
        FlatNo: _data.flatName,
        MasterLocationId: 0, //_data.locationId,
        MasterLocation: _data.locationDesc + '',
        ContractorId: _data.contractorId,
        ContractorName: _data.contractorName,
        ActivityId: _data.activityId,
        ActivityName: _data.activityName,
        EntryDate: _data.insertedOn,
        OnlineId: _data.wirId,
        TowerInchargeId: _data.towerInchargeId,
        TowerInchargeName: _data.towerIncharge,
        CheckListData: _data.lstchl,
        EntryDate: DateHelper.ConvertToUserFormat(_data.insertedOn),
      };
      await SqliteHelper.saveRejectedWIRForContractor(wirData)
        .then(result => {
          console.log(
            'Saved WIR [Rejected] : ',
            wirData.OnlineId,
            result.insertId,
          );
        })
        .catch(error => {
          console.log('ERROR Saved WIR [Rejected] : ', error);
          Alert.alert('NC Save Error', error.toString());
        });
    }
  }

  /* =========  Download Data If QA  User   ========= */
  if (sessionData.Category === Enums.USER_TYPE.QualityTeam) {
    // DOWNLOAD Rejected WIR Details For Contractor
    const wirRequestResult =
      await WirDownloader.downloadWIRDetailsForQAApproval();
    if (wirRequestResult.success === false) {
      Alert.alert(
        'WIR Download Failed',
        'Failed TO Download WIR Quality Details : ' +
          wirRequestResult.errorMessage,
      );
      return;
    }
    //wirRequestResult.wirData.forEach(async (_data) => {
    for (let index = 0; index < wirRequestResult.wirData.length; index++) {
      _data = wirRequestResult.wirData[index];
      const wirData = {
        ProjectID: _data.projectId,
        ProjectName: _data.projectName,
        PhaseId: _data.phaseId,
        PhaseName: _data.phaseName,
        TowerId: _data.towerId,
        TowerName: _data.towerName,
        FloorId: _data.floorId,
        FloorName: _data.floorName,
        FlatId: _data.flatId,
        FlatNo: _data.flatName,
        MasterLocationId: 0, //_data.locationId,
        MasterLocation: _data.locationDesc + '',
        ContractorId: _data.contractorId,
        ContractorName: _data.contractorName,
        ActivityId: _data.activityId,
        ActivityName: _data.activityName,
        EntryDate: _data.insertedOn,
        OnlineId: _data.wirId,
        TowerInchargeId: _data.towerInchargeId,
        TowerInchargeName: _data.towerIncharge,
        CheckListData: _data.lstchl,
        EntryDate: DateHelper.ConvertToUserFormat(_data.insertedOn),
      };
      await SqliteHelper.saveWIRForQAApprovalPending(wirData)
        .then(result => {
          console.log(
            'Saved WIR [Quality - QA Approval] : ',
            wirData.OnlineId,
            result.insertId,
          );
        })
        .catch(error => {
          console.log('ERROR Saved WIR [Quality] : ', error);
          Alert.alert('NC Save Error', error.toString());
        });
    }
  }

  /* =========  Download Data If PMC User   ========= */
  if (
    sessionData.Category === Enums.USER_TYPE.Employee ||
    sessionData.Category === Enums.USER_TYPE.PMC
  ) {
    if (sessionData.UserRole == Enums.EMPLOYEE_ROlE.SQH) {
      await getWirListForSqh();
    }

    const wirRequestResult = await WirDownloader.downloadWIRDetailsForPMC();

    if (wirRequestResult.success === false) {
      Alert.alert(
        'WIR Download Failed',
        'Failed TO Download WIR Fresh Details : ' +
          wirRequestResult.errorMessage,
      );
      return;
    }
    //wirRequestResult.wirData.forEach(async (_data) => {
    for (let index = 0; index < wirRequestResult.wirData.length; index++) {
      _data = wirRequestResult.wirData[index];
      const wirData = {
        ProjectID: _data.projectId,
        ProjectName: _data.projectName,
        PhaseId: _data.phaseId,
        PhaseName: _data.phaseName,
        TowerId: _data.towerId,
        TowerName: _data.towerName,
        FloorId: _data.floorId,
        FloorName: _data.floorName,
        FlatId: _data.flatId,
        FlatNo: _data.flatName,
        MasterLocationId: 0, //_data.locationId,
        MasterLocation: _data.locationDesc + '',
        ContractorId: _data.contractorId,
        ContractorName: _data.contractorName,
        ActivityId: _data.activityId,
        ActivityName: _data.activityName,
        EntryDate: _data.insertedOn,
        OnlineId: _data.wirId,
        CheckListData: _data.lstchl,
        TowerInchargeId: _data.towerInchargeId,
        TowerInchargeName: _data.towerIncharge,
        EntryDate: DateHelper.ConvertToUserFormat(_data.insertedOn),
      };
      await SqliteHelper.saveOnlineWIRForPMC(
        wirData,
        Enums.WIR_ENTRY_TYPE.DOWNLOADED_PMC,
      )
        .then(result => {
          console.log(
            'Saved WIR [For Approval] : ',
            wirData.OnlineId,
            result.insertId,
          );
        })
        .catch(error => {
          // Alert.alert("Error", 'WIR Save Error')
        });
    }
  }
  console.log('Downloading WIR Data Complete.');
}

const getWirListForSqh = async () => {
  const wirSqhListResult = await WirDownloader.downloadWIRDetailsForSQH();

  if (wirSqhListResult.success === false) {
    Alert.alert(
      'WIR Download Failed',
      'Failed TO Download WIR Fresh Details : ' + wirSqhListResult.errorMessage,
    );
    return;
  }
  //wirSqhListResult.wirData.forEach(async (_data) => {
  for (let index = 0; index < wirSqhListResult.wirData.length; index++) {
    _data = wirSqhListResult.wirData[index];
    const wirData = {
      ProjectID: _data.projectId,
      ProjectName: _data.projectName,
      PhaseId: _data.phaseId,
      PhaseName: _data.phaseName,
      TowerId: _data.towerId,
      TowerName: _data.towerName,
      FloorId: _data.floorId,
      FloorName: _data.floorName,
      FlatId: _data.flatId,
      FlatNo: _data.flatName,
      MasterLocationId: 0, //_data.locationId,
      MasterLocation: _data.locationDesc + '',
      ContractorId: _data.contractorId,
      ContractorName: _data.contractorName,
      ActivityId: _data.activityId,
      ActivityName: _data.activityName,
      EntryDate: _data.insertedOn,
      OnlineId: _data.wirId,
      CheckListData: _data.lstchl,
      TowerInchargeId: _data.towerInchargeId,
      TowerInchargeName: _data.towerIncharge,
      EntryDate: DateHelper.ConvertToUserFormat(_data.insertedOn),
    };
    await SqliteHelper.saveOnlineWIRForPMC(
      wirData,
      Enums.WIR_ENTRY_TYPE.DOWNLOADED_SQH,
    )
      .then(result => {
        console.log(
          'Saved WIR [For Approval] : ',
          wirData.OnlineId,
          result.insertId,
        );
      })
      .catch(error => {
        // Alert.alert('Error', 'WIR Save SQH Error');
      });
  }
};

export async function DownloadSnaggingData(startD, endD) {
  const sessionData = await GetData('session');

  /* =========  Download Data If Contractor User   ========= */
  if (sessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
    /* DOWNLOAD Fresh Snagging Details For Contractor */
    let snaggingRequestResult =
      await SnaggingDownloader.downloadSnaggingDetailsForContractor(
        startD,
        endD,
      );

    if (snaggingRequestResult.success === false) {
      Alert.alert(
        'Snagging Download Failed',
        'Failed TO Download Snagging Fresh Details : ' +
          snaggingRequestResult.errorMessage,
      );
      return;
    }
    for (
      let index = 0;
      index < snaggingRequestResult.snaggingData.length;
      index++
    ) {
      _data = snaggingRequestResult.snaggingData[index];
      const snaggingData = {
        ProjectID: _data.projectId,
        ProjectName: _data.projectName,
        PhaseId: _data.phaseId,
        PhaseName: _data.phaseName,
        TowerId: _data.towerId,
        TowerName: _data.towerName,
        FloorId: _data.floorId,
        FloorName: _data.floorName,
        FlatId: _data.flatId,
        FlatNo: _data.flatName,
        MasterLocationId: 0, //_data.locationId,
        MasterLocation: _data.locationDesc + '',
        ContractorId: _data.contractorId,
        ContractorName: _data.contractorName,
        ActivityId: _data.activityId,
        ActivityName: _data.activityName,
        RootCause: _data.recertificationComments, //_data.rootCause,
        CorrectiveAction: _data.correctiveAction,
        PreventiveAction: _data.preventiveAction,
        ImagePathContractor: _data.rectificationImagePath,
        EntryDate: _data.insertedOn,
        OnlineId: _data.snagId,
        CheckListData: _data.lstchl,
        EntryDate: DateHelper.ConvertToUserFormat(_data.insertedOn),
      };
      await SqliteHelper.saveOnlineSnaggingForContractor(snaggingData)
        .then(result => {
          console.log(
            'Saved Snagging [For Approval] : ',
            snaggingData.OnlineId,
            result.insertId,
          );
        })
        .catch(error => {
          Alert.alert('Snagging Save Error', error.toString());
        });
    }

    // DOWNLOAD Rejected Snagging Details For Contractor
    snaggingRequestResult =
      await SnaggingDownloader.downloadRejectedSnaggingForContractor(
        startD,
        endD,
      );
    if (snaggingRequestResult.success === false) {
      Alert.alert(
        'Snagging Download Failed',
        'Failed TO Download Snagging Rejection Details : ' +
          snaggingRequestResult.errorMessage,
      );
      return;
    }
    for (
      let index = 0;
      index < snaggingRequestResult.snaggingData.length;
      index++
    ) {
      _data = snaggingRequestResult.snaggingData[index];
      const snaggingData = {
        ProjectID: _data.projectId,
        ProjectName: _data.projectName,
        PhaseId: _data.phaseId,
        PhaseName: _data.phaseName,
        TowerId: _data.towerId,
        TowerName: _data.towerName,
        FloorId: _data.floorId,
        FloorName: _data.floorName,
        FlatId: _data.flatId,
        FlatNo: _data.flatName,
        MasterLocationId: 0, //_data.locationId,
        MasterLocation: _data.locationDesc + '',
        ContractorId: _data.contractorId,
        ContractorName: _data.contractorName,
        ActivityId: _data.activityId,
        ActivityName: _data.activityName,
        RootCause: _data.recertificationComments, //_data.rootCause,
        CorrectiveAction: _data.correctiveAction,
        PreventiveAction: _data.preventiveAction,
        ImagePathContractor: _data.rectificationImagePath,
        EntryDate: _data.insertedOn,
        OnlineId: _data.snagId,
        RejectionReason: _data.rejectReason,
        EntryDate: DateHelper.ConvertToUserFormat(_data.insertedOn),
        CheckListData: _data.lstchl,
      };
      await SqliteHelper.saveRejectedSnaggingForContractor(snaggingData)
        .then(result => {
          console.log(
            'Saved Snagging [Rejected] : ',
            snaggingData.OnlineId,
            result.insertId,
          );
        })
        .catch(error => {
          console.log('ERROR Saved Snagging [Rejected] : ', error);
          Alert.alert('Snagging Save Error', error.toString());
        });
    }
  }

  /* =========  Download Data If PMC User   ========= */
  if (
    sessionData.Category === Enums.USER_TYPE.Employee ||
    sessionData.Category === Enums.USER_TYPE.PMC
  ) {
    // DOWNLOAD snagging Details For PMC

    let snaggingRequestResult =
      await SnaggingDownloader.downloadSnaggingDetailsForPMC(startD, endD);
    if (snaggingRequestResult.success === false) {
      Alert.alert(
        'Snagging Download Failed',
        'Failed TO Download Snagging PMC Details : ' +
          snaggingRequestResult.errorMessage,
      );
      return;
    }
    for (
      let index = 0;
      index < snaggingRequestResult.snaggingData.length;
      index++
    ) {
      _data = snaggingRequestResult.snaggingData[index];
      const snaggingData = {
        ProjectID: _data.projectId,
        ProjectName: _data.projectName,
        PhaseId: _data.phaseId,
        PhaseName: _data.phaseName,
        TowerId: _data.towerId,
        TowerName: _data.towerName,
        FloorId: _data.floorId,
        FloorName: _data.floorName,
        FlatId: _data.flatId,
        FlatNo: _data.flatName,
        MasterLocationId: 0, //_data.locationId,
        MasterLocation: _data.locationDesc + '',
        ContractorId: _data.contractorId,
        ContractorName: _data.contractorName,
        ActivityId: _data.activityId,
        ActivityName: _data.activityName,
        RootCause: _data.recertificationComments, //_data.rootCause,
        CorrectiveAction: _data.correctiveAction,
        PreventiveAction: _data.preventiveAction,
        ImagePathContractor: _data.rectificationImagePath,
        EntryDate: _data.insertedOn,
        OnlineId: _data.snagId,
        RejectionReason: _data.rejectReason,
        EntryDate: DateHelper.ConvertToUserFormat(_data?.insertedOn),
        CheckListData: _data.lstchl,
      };
      await SqliteHelper.saveSnaggingForPMC(snaggingData)
        .then(result => {
          console.log(
            'Saved Snagging [PMC] : ',
            snaggingData.OnlineId,
            result.insertId,
          );
        })
        .catch(error => {
          console.log('ERROR Saved Snagging [PMC-] : ', error);
          Alert.alert('Snagging Save Error', error.toString());
        });
    }
  }
  console.log('Downloading Snagging Data Complete.');
}

export async function DownloadAuditData() {
  const sessionData = await GetData('session');
  console.log('Downloading Audit Data Started');

  /* =========  Download Data If PMC User   ========= */
  if (
    sessionData.Category === Enums.USER_TYPE.Employee ||
    sessionData.Category === Enums.USER_TYPE.PMC ||
    sessionData.Category === Enums.USER_TYPE.AuditTeam
  ) {
    let auditPlannerResponse =
      await AuditDownloader.downloadAuditPlannerListDataForPMC();

    if (auditPlannerResponse.success === false) {
      Alert.alert(
        'Audit Planner Download Failed',
        'Failed TO Download Audit Planner PMC Details : ' +
          auditPlannerResponse.errorMessage,
      );
      return;
    }
    if (auditPlannerResponse.auditData.length == 0) {
      handleError('Error', 'No Audit Planner data found.');
      return;
    }

    for (
      let index = 0;
      index < auditPlannerResponse.auditData.items.length;
      index++
    ) {
      const _data = auditPlannerResponse.auditData.items[index];

      const auditPlannerData = {
        OnlineId: _data.id,
        ProjectID: _data.projectId,
        ProjectName: _data.projectName,
        PhaseId: _data.phaseId,
        PhaseName: _data.phaseName,
        TowerId: _data.towerId,
        TowerName: _data.towerName,
        AuditDate: _data.auditDate,
        EndDate: _data.endDate,
        StartDate: _data.startDate,
        AuditPlannerTypeId: _data.auditPlannerTypeId,
      };

      await SqliteHelper.saveAuditPlannerForPMC(auditPlannerData)
        .then(result => {
          console.log(
            'Saved Audit [PMC] Planner : ',
            auditPlannerData.OnlineId,
            result.insertId,
          );
        })
        .catch(error => {
          console.log('ERROR Saved Audit Planner [PMC-] : ', error);
          // Alert.alert('Audit Save Error', error.toString());
        });
    }
  }

  console.log('Downloading Audit Data Complete.');
}

export async function DownloadSuggestionData() {
  const sessionData = await GetData('session');
  console.log('====================================');
  console.log('sss', sessionData);
  console.log('====================================');
  //  Downloading Suggestion Details
  const data = await SuggestionService.GetCommonSuggestionData();
  await SuggestionService.LoadProjectSuggestion(sessionData.UserId);

  const dataCheckList = await SuggestionService.GetCheckListData();
  await SuggestionService.LoadCheckListSuggestion(dataCheckList.data);

  await SuggestionService.GetWirCheckListData();

  await SuggestionService.LoadEmployeeSuggestion(sessionData.UserId);
  await TestRepoMaterial.downloadMaterialList();

  //  WIR Validation Data
  const wirValidationData = await SuggestionService.FetchWIRValidationData(
    sessionData.UserId,
  );
  await SuggestionService.LoadWIRValidationData(wirValidationData.data);

  if (data.data) {
    await SuggestionService.LoadActivitySuggestionForStructuralRepo(
      data.data[19],
    );
    await SuggestionService.LoadActivitySuggestion(data.data[0]);
    await SuggestionService.LoadActivitySuggestionForWIR(data.data[6]);
    await SuggestionService.LoadActivitySuggestionForAudit(data.data[7]);
    await SuggestionService.LoadActivitySuggestionForSnagging(data.data[8]);
    await SuggestionService.LoadActivitySuggestionForPMCheck(data.data[9]);
    await SuggestionService.LoadActivitySuggestionForCCCheck(data.data[15]);
    await SuggestionService.LoadActivitySuggestionForPDCheck(data.data[16]);
    await SuggestionService.LoadActivitySuggestionForRHCheck(data.data[17]);
    await SuggestionService.LoadActivitySuggestionForZCEOCheck(data.data[18]);
    await SuggestionService.LoadActivitySuggestionForArchitectQHour(
      data.data[11],
    );
    await SuggestionService.LoadNCSuggestion(data.data[1]);
    await SuggestionService.LoadNatureOccurrenceSuggestion(data.data[2]);
    await SuggestionService.LoadSeveritySuggestion(data.data[3]);
    await SuggestionService.LoadLocationSuggestion(data.data[4]);
  } else {
    Alert.alert('Download Error', 'Suggestion API Are Not Working Properly');
  }
}

export async function DownloadWIRValidationData() {
  //  WIR Validation Data
  const sessionData = await GetData('session');
  const wirValidationData = await SuggestionService.FetchWIRValidationData(
    sessionData.UserId,
  );
  await SuggestionService.LoadWIRValidationData(wirValidationData.data);
}

export async function DownloadAllRequiredDetails() {
  await DownloadSuggestionData();

  //await DownloadNCData();

  //await DownloadPMCheckFailedData();

  //await DownloadWIRData();

  //await DownloadAuditData();

  //await DownloadSnaggingData();

  await DownloadWIRValidationData();
}

export async function DownloadPMCheckFailedData() {
  const sessionData = await GetData('session');
  console.log('Downloading PMCheck_Failed Data Started--');
  /* =========  Download Data If Contractor User   ========= */
  if (sessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
    //  Downloading Pending Compliance NC List For Contractor
    let apiRequestResult =
      await PMCheckFailedDownloader.downloadPMCheckFailedDetailsForContractor();
    if (apiRequestResult.success === false) {
      Alert.alert(
        'PMCheck_Failed Download Failed',
        'Failed TO Download PMCheck Failed Details : ' +
          apiRequestResult.errorMessage,
      );
      return;
    }

    for (let index = 0; index < apiRequestResult.ncData.length; index++) {
      _data = apiRequestResult.ncData[index];
      // if (_data.status != 1) {
      //     //  If Status is 1 Then Means It Is Fresh Entry, Otherwise It Can Be Rejected Entry
      //     continue;
      // }
      const singleData = {
        ProjectID: _data.projectID,
        ProjectName: _data.projectName + '',
        PhaseId: _data.phaseId,
        PhaseName: _data.phaseName + '',
        TowerId: _data.towerId,
        TowerName: _data.towerName + '',
        FloorId: _data.floorId,
        FloorName: _data.floorName + '',
        FlatId: _data.flatId,
        FlatNo: _data.flatName,
        MasterLocationId: 0, //,_data.locationId,
        MasterLocation: _data.locationDesc + '',
        ContractorId: _data.contractorId,
        ContractorName: _data.contractorName + '',
        ActivityId: _data.activityId,
        ActivityName: _data.activityName + '',
        TowerInchargeId: _data.towerInchargeId,
        TowerInchargeName: _data.towerInchargeName + '',
        NCId: _data.ncId,
        NCName: _data.ncName + '',
        SeverityId: _data.severityId,
        SeverityName: _data.severityName + '',
        NatureOfOccurrenceId: _data.natureOfOccurrenceId,
        NatureOfOccurrenceName: _data.natureOfOccurrenceName + '',
        NCComments: _data.ncComments,
        ClosureDate: _data.closureDate,
        ImagePath: _data.attachmentFile1Path,
        ImagePath2: _data.attachmentFile2Path,
        ImagePath3: _data.attachmentFile3Path,
        // ImagePathContractor: _data.rejectedImagePath1,
        // ImagePathContractor2: _data.rejectedImagePath2,
        // ImagePathContractor3: _data.rejectedImagePath3,
        ImagePathContractor: _data.attachmentFile1Path,
        ImagePathContractor2: _data.attachmentFile2Path,
        ImagePathContractor3: _data.attachmentFile3Path,
        OnlineId: _data.responceId,
        InsertedOn: DateHelper.ConvertToUserFormat(_data.insertedOn),
        ItemName: _data.itemName,
        Category: +_data.moduleType,
      };

      console.log(
        'PMCheck_Failed Saved For Contractor (Fresh Entry) ',
        singleData.OnlineId,
      );

      await SqliteHelper.saveOnlinePmcheckFailedDataForContractor(singleData)
        .then(result => {
          console.log(
            'PMCheck Failed Saved For Contractor',
            singleData.OnlineId,
            result.insertId,
          );
        })
        .catch(error => {
          Alert.alert('PMCheck Failed Save Error', error.toString());
        });
    }
    apiRequestResult = undefined;

    //  Downloading Rejected Compliance List For Contractor
    apiRequestResult =
      await PMCheckFailedDownloader.downloadRejectedPMCheckFailedForContractor();
    if (apiRequestResult.success === false) {
      Alert.alert(
        'PMCheck Failed Download Failed',
        'Failed TO Download PMCheck Failed Rejected Details : ' +
          apiRequestResult.errorMessage,
      );
      return;
    }

    for (let index = 0; index < apiRequestResult?.ncData?.length; index++) {
      _data = apiRequestResult.ncData[index];
      const singleData = {
        ProjectID: _data.projectID,
        ProjectName: _data.projectName + '',
        PhaseId: _data.phaseId,
        PhaseName: _data.phaseName + '',
        TowerId: _data.towerId,
        TowerName: _data.towerName + '',
        FloorId: _data.floorId,
        FloorName: _data.floorName + '',
        FlatId: _data.flatId,
        FlatNo: _data.flatName,
        MasterLocationId: 0, //,_data.locationId,
        MasterLocation: _data.locationDesc + '',
        ContractorId: _data.contractorId,
        ContractorName: _data.contractorName + '',
        ActivityId: _data.activityId,
        ActivityName: _data.activityName + '',
        TowerInchargeId: _data.towerInchargeId,
        TowerInchargeName: _data.towerInchargeName + '',
        NCId: _data.ncId,
        NCName: _data.ncName + '',
        SeverityId: _data.severityId,
        SeverityName: _data.severityName + '',
        NatureOfOccurrenceId: _data.natureOfOccurrenceId,
        NatureOfOccurrenceName: _data.natureOfOccurrenceName + '',
        NCComments: _data.ncComments,
        ClosureDate: _data.closureDate,
        ImagePath: _data.attachmentFile1Path,
        ImagePath2: _data.attachmentFile2Path,
        ImagePath3: _data.attachmentFile3Path,
        // ImagePathContractor: _data.rejectedImagePath1,
        // ImagePathContractor2: _data.rejectedImagePath2,
        // ImagePathContractor3: _data.rejectedImagePath3,
        ImagePathContractor: _data.attachmentFile1Path,
        ImagePathContractor2: _data.attachmentFile2Path,
        ImagePathContractor3: _data.attachmentFile3Path,
        OnlineId: _data.responceId,
        InsertedOn: DateHelper.ConvertToUserFormat(_data.insertedOn), // Pending To Add In API

        // PENDING FROM HERE
        RootCause: _data.rootCase,
        CorrectiveAction: _data.correctiveAction,
        PreventiveAction: _data.correction,
        RejectionReason: _data.rejectReason,
        ItemName: _data.itemName,
        Category: +_data.moduleType,
      };

      await SqliteHelper.saveRejectedPmcheckFailedForContractor(singleData)
        .then(result => {
          console.log(
            'PMCheck_Failed Saved Rejected ',
            singleData.OnlineId,
            result.insertId,
          );
        })
        .catch(error => {
          Alert.alert('Rejected PMCheck_Failed Save Error', error.toString());
        });
    }
  }

  /* =========  Download Data If PMC User   ========= */
  if (
    sessionData.Category === Enums.USER_TYPE.Employee ||
    sessionData.Category === Enums.USER_TYPE.PMC
  ) {
    const apiRequestResult =
      await PMCheckFailedDownloader.downloadPMCheckFailedDetailsForPMC();
    if (apiRequestResult.success === false) {
      Alert.alert(
        'PMCHECK_FAILED Download Failed',
        'Failed TO Download PMCHECK_FAILED Details : ' +
          apiRequestResult.errorMessage,
      );
      return;
    }

    for (let index = 0; index < apiRequestResult.ncData.length; index++) {
      _data = apiRequestResult.ncData[index];
      const singleData = {
        ProjectID: _data.projectID,
        ProjectName: _data.projectName + '',
        PhaseId: _data.phaseId,
        PhaseName: _data.phaseName + '',
        TowerId: _data.towerId,
        TowerName: _data.towerName + '',
        FloorId: _data.floorId,
        FloorName: _data.floorName + '',
        FlatId: _data.flatId,
        FlatNo: _data.flatName,
        MasterLocationId: 0, //,_data.locationId,
        MasterLocation: _data.locationDesc + '',
        ContractorId: _data.contractorId,
        ContractorName: _data.contractorName + '',
        ActivityId: _data.activityId,
        ActivityName: _data.activityName + '',
        TowerInchargeId: _data.towerInchargeId,
        TowerInchargeName: _data.towerInchargeName + '',
        NCId: _data.ncId,
        NCName: _data.ncName + '',
        SeverityId: _data.severityId,
        SeverityName: _data.severityName + '',
        NatureOfOccurrenceId: _data.natureOfOccurrenceId,
        NatureOfOccurrenceName: _data.natureOfOccurrenceName + '',
        NCComments: _data.ncComments,
        ClosureDate: _data.closureDate,
        ImagePath: _data.attachmentFile1Path,
        ImagePath2: _data.attachmentFile2Path,
        ImagePath3: _data.attachmentFile3Path,
        //ImagePathContractor: _data.rejectedImagePath1,
        //ImagePathContractor2: _data.rejectedImagePath2,
        //ImagePathContractor3: _data.rejectedImagePath3,
        ImagePathContractor: _data.attachmentFile1Path,
        ImagePathContractor2: _data.attachmentFile2Path,
        ImagePathContractor3: _data.attachmentFile3Path,
        OnlineId: _data.responceId,
        InsertedOn: DateHelper.ConvertToUserFormat(_data.insertedOn),

        // PENDING FROM HERE
        RootCause: _data.rootCase,
        CorrectiveAction: _data.correctiveAction,
        PreventiveAction: _data.correction,
        RejectionReason: _data.rejectReason,
        ItemName: _data.itemName,
        Category: +_data.moduleType,
      };

      await SqliteHelper.saveOnlinePmcheckFailedForPMC(singleData)
        .then(result => {
          console.log(
            'PMCHECK FAILED Saved For PMC',
            singleData.OnlineId,
            result.insertId,
          );
        })
        .catch(error => {
          Alert.alert('PMCHECK FAILED PMC Save Error', error.toString());
        });
    }
  }
  console.log('Downloading PMCHECK FAILED Data Complete.');
}
