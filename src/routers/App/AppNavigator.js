import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';

import Parent from '../root/RootNavigation';
import Splash from '../../screens/splash/Splash';
import {RouteName} from '../../constants/RouteName';
import SubMenu from '../../screens/SubMenu/SubMenu';
import DrawerNavigator from '../drawer/DrawerNavigator';
import Menu from '../../screens/Menu/Menu';
import Enums from '../../constants/Enums';
import WIRNew from '../../screens/WIR/WIRNew/WIRNew';
import WIRNewStep2 from '../../screens/WIR/WIRNew/WIRStep2/WIRNewStep2';
import WIRList from '../../screens/WIR/WIRList/WIRList';
import NCNew from '../../screens/NonCompliance/NCNew/NCNew';
import NCRemarks from '../../screens/NonCompliance/NCNew/NCRemarks/NCRemarks';
import NCNewStep2 from '../../screens/NonCompliance/NCNew/NCStep2/NCNewStep2';
import NCFaitAccompli from '../../screens/NonCompliance/NCFaitAccompli/NCFaitAccompli';
import NCList from '../../screens/NonCompliance/NCList/NCList';
import AuditNew from '../../screens/Audit/AuditNew/AuditNew';
import AuditPlanner from '../../screens/Audit/AuditNew/AuditPlanner/AuditPlanner';
import AuditList from '../../screens/Audit/AuditList/AuditList';
import AuditNewStep2 from '../../screens/Audit/AuditNew/AuditStep2/AuditNewStep2';
import AuditRemarks from '../../screens/Audit/AuditNew/AuditRemarks/AuditRemarks';
import PMCheckFailedNew from '../../screens/PMCheckFailed/PMCheckFailedNew/PMCheckFailedNew';
import PMCheckFailedRemarks from '../../screens/PMCheckFailed/PMCheckFailedNew/PMCheckFailedRemarks/PMCheckFailedRemarks';
import PMCheckFailedNewStep2 from '../../screens/PMCheckFailed/PMCheckFailedNew/PMCheckFailedStep2/PMCheckFailedNewStep2';
import PMCheckFailedList from '../../screens/PMCheckFailed/PMCheckFailedList/PMCheckFailedList';
import SnaggingNew from '../../screens/Snagging/SnaggingNew/SnaggingNew';
import SnaggingList from '../../screens/Snagging/SnaggingList/SnaggingList';
import SnaggingNewStep2 from '../../screens/Snagging/SnaggingNew/SnaggingStep2/SnaggingNewStep2';
import SnaggingRemarks from '../../screens/Snagging/SnaggingNew/SnaggingRemarks/SnaggingRemarks';
import PMCheckNew from '../../screens/PMCheck/PMCheckNew/PMCheckNew';
import PMCheckList from '../../screens/PMCheck/PMCheckList/usePMCheckList';
import PMCheckStep2 from '../../screens/PMCheck/PMCheckNew/PMCheckStep2/PMCheckNewStep2';
import ArchitectQHourNew from '../../screens/ArchitectQHour/ArchitectQHourNew/ArchitectQHourNew';
import ArchitectQHourList from '../../screens/ArchitectQHour/ArchitectQHourList/ArchitectQHourList';
import ArchitectQHourStep2 from '../../screens/ArchitectQHour/ArchitectQHourNew/ArchitectQHourStep2/ArchitectQHourStep2';
import CHCheckNew from '../../screens/CHCheck/CHCheckNew/CHCheckNew';
import CHCheckList from '../../screens/CHCheck/CHCheckList/CHCheckList';
import CHCheckNewStep2 from '../../screens/CHCheck/CHCheckNew/CHCheckStep2/CHCheckNewStep2';
import OHCheckNew from '../../screens/OHCheck/OHCheckNew/OHCheckNew';
import OHCheckList from '../../screens/OHCheck/OHCheckList/OHCheckList';
import OHCheckNewStep2 from '../../screens/OHCheck/OHCheckNew/OHCheckStep2/OHCheckNewStep2';
import CCCheckNew from '../../screens/CCCheck/CCCheckNew/CCCheckNew';
import CCCheckList from '../../screens/CCCheck/CCCheckList/CCCheckList';
import CCCheckStep2 from '../../screens/CCCheck/CCCheckNew/CCCheckStep2/CCCheckNewStep2';
import PDCheckNew from '../../screens/PD/PDCheckNew/PDCheckNew';
import PDCheckList from '../../screens/PD/PDCheckList/PDCheckList';
import PDCheckStep2 from '../../screens/PD/PDCheckNew/PDCheckStep2/PDCheckNewStep2';
import RHCheckNew from '../../screens/RH/RHCheckNew/RHCheckNew';

import RHCheckList from '../../screens/RH/RHCheckList/RHCheckList';
import RHCheckStep2 from '../../screens/RH/RHCheckNew/RHCheckStep2/RHCheckNewStep2';
import ZCEOCheckNew from '../../screens/ZCEO/ZCEOCheckNew/ZCEOCheckNew';
import ZCEOCheckList from '../../screens/ZCEO/ZCEOCheckList/ZCEOCheckLIst';
import ZCEOCheckStep2 from '../../screens/ZCEO/ZCEOCheckNew/ZCEOCheckStep2/ZCEOCheckNewStep2';
import PDReviewsNew from '../../screens/PD Reviews/PDReviewsNew/PDReviewsNew';
import PDReviewsList from '../../screens/PD Reviews/PDReviewsList/PDReviewsList';
import PDReviewsNewStep2 from '../../screens/PD Reviews/PDReviewsNew/PDReviewsStep2/PDReviewsNewStep2';
import PDProjectList from '../../screens/PD Reviews/PDReviewsNew/PDProjectList/PDProjectList';
import GeoFenceNew from '../../screens/GeoFence/GeoFenceNew/GeoFenceNew';
import Map from '../../components/UI/Map';
import GeoFenceList from '../../screens/GeoFence/GeoFenceList/GeoFenceList';
import ViewSop from '../../screens/Play Book/ViewSop/ViewSop';
import SOPList from '../../screens/Play Book/SOP List/SOPList';
import {colors} from '../../utils/theme';
import SubMenu2 from '../../screens/Sub Menu 2/SubMenu2';
import PdfView from '../../components/UI/PdfView';
import SOPCheckList from '../../screens/Play Book/ViewSop/SOPChecklist/SOPCheckList';
import Dashboard from '../../screens/Dashboard/Dashboard';
import TestRepoNew from '../../screens/TestRepo/TestRepo New/TestRepoNew';
import TestRepoList from '../../screens/TestRepo/TestRepo List/TestRepoList';
import Profile from '../../screens/profile/Profile';
import MapScreen from '../../screens/MapScreen/MapScreen';
import PdfShow from '../../components/UI/PdfShow';
import ErrorLog from '../../screens/ErrorLog/ErrorLog';
import AuditDraftCheckList from '../../screens/Audit/AuditList/Draft Checklist/AuditDraftCheckList';
import ChatBot from '../../screens/ChatBot/ChatBot';
import ChatBotHome from '../../screens/ChatBot/ChatBotHome/ChatBotHome';
import WIRQualityList from '../../screens/WIR/WIRQualityList/WIRQualityList';
import StrRepoNew from '../../screens/Str Repo/StrRepo New/StrRepoNew';
import StrRepoNewStep2 from '../../screens/Str Repo/StrRepo New/StrRepoStep2/StrRepoNewStep2';
import StrRepoList from '../../screens/Str Repo/Str List/StrRepoList';
import Qsi from '../../screens/Qsi/qsi';
import Top10Nc from '../../screens/Dashboard/Top10Nc/Top10Nc';
import PmDashboared from '../../screens/Dashboard/PMDashbored/PmDashboared';
import NCCheckStatus from '../../screens/NonCompliance/NCCehckStatus/NCCheckStatus';
import LidarNcList from '../../screens/LidarNc/LidarNcList/LidarNcList';
import LidarNcNewStep2 from '../../screens/LidarNc/LidarNcNew/LidarNCStep2/LidarNcNewStep2';
import LidarNcNew from '../../screens/LidarNc/LidarNcNew/LidarNcNew';
import LidarNcRemarks from '../../screens/LidarNc/LidarNcNew/LidarNcRemarks/LidarNcRemarks';

const Stack = createStackNavigator();
const AppNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        header: () => null,
        cardStyle: {backgroundColor: colors.bg},
      }}>
      <Stack.Screen name="parent" component={DrawerNavigator} />

      <Stack.Screen name={RouteName.DashBoard} component={Dashboard} />
      <Stack.Screen name={RouteName.Qsi} component={Qsi} />
      <Stack.Screen name={RouteName.Top10Nc} component={Top10Nc} />
      <Stack.Screen name={RouteName.PmDashBoared} component={PmDashboared} />
      <Stack.Screen name={RouteName.Profile} component={Profile} />
      <Stack.Screen name={RouteName.Map} component={MapScreen} />

      <Stack.Screen name={RouteName.Submenu} component={SubMenu} />
      <Stack.Screen name={RouteName.Submenu2} component={SubMenu2} />
      <Stack.Screen name={RouteName.Pdf} component={PdfView} />
      <Stack.Screen name={RouteName.PdfShow} component={PdfShow} />
      <Stack.Screen name={RouteName.errorLog} component={ErrorLog} />

      <Stack.Screen name={RouteName.TestRepoNew} component={TestRepoNew} />
      <Stack.Screen name={RouteName.TestRepoList} component={TestRepoList} />
      <Stack.Screen name={RouteName.ChatBot} component={ChatBot} />
      <Stack.Screen name={RouteName.ChatBotHome} component={ChatBotHome} />

      {/* Lidar nc  */}
      <Stack.Screen name={RouteName.LidarNcList} component={LidarNcList} />
      <Stack.Screen name={RouteName.LidarNcNew} component={LidarNcNew} />
      <Stack.Screen
        name={RouteName.LidarNcNew_Step2}
        component={LidarNcNewStep2}
      />
      <Stack.Screen
        name={RouteName.LidarNcRemarks}
        component={LidarNcRemarks}
      />

      {/* ==== Structural Report ==== */}
      <Stack.Screen
        name={RouteName.StrRepoNew}
        component={StrRepoNew}
        options={{
          title: 'NC Details',
        }}
      />

      <Stack.Screen
        name={RouteName.StrRepoNew_Step2}
        component={StrRepoNewStep2}
        options={{
          title: 'NC Details',
        }}
      />

      <Stack.Screen
        name={RouteName.StrRepoList}
        component={StrRepoList}
        options={({route, navigation}) => {
          let MenuTitle = 'NC List';
          switch (route.params?.type) {
            case Enums.NC_LIST_TYPE.OFFLINE_ENTRY:
              MenuTitle = 'Draft NC';
              break;
            case Enums.NC_LIST_TYPE.PENDING_ENTRY_CONTRACTOR:
              MenuTitle = 'Pending NC List';
              break;
            case Enums.NC_LIST_TYPE.PENDING_VERIFICATION_PMC:
              MenuTitle = 'Pending Compliance List';
              break;
            case Enums.NC_LIST_TYPE.REJECTED_CONTRACTOR:
              MenuTitle = 'Rejected NC List';
              break;
            case Enums.NC_LIST_TYPE.QA_APPROVAL_PENDING:
              MenuTitle = 'Quality Pending NC List';
              break;
            case Enums.NC_LIST_TYPE.ONLINE_HISTORY:
              MenuTitle = 'My Old NC';
              break;
          }
          return {
            title: MenuTitle,
          };
        }}
      />

      {/* wir */}

      <Stack.Screen
        name="WIRNew"
        component={WIRNew}
        options={{
          title: 'WIR Details',
        }}
      />

      <Stack.Screen
        name={RouteName.WIRQualityList}
        component={WIRQualityList}
        options={{
          title: 'WIR Quality List',
        }}
      />
      <Stack.Screen
        name="WIRList"
        component={WIRList}
        // options={({route, navigation}) => {
        //   let MenuTitle = 'WIR List'
        //   switch (route.params?.type) {
        //     case Enums.WIR_LIST_TYPE.OFFLINE_ENTRY:
        //       MenuTitle = 'Draft WIR'
        //       break
        //     case Enums.WIR_LIST_TYPE.PENDING_VERIFICATION_PMC:
        //       MenuTitle = 'Pending WIR Approval List'
        //       break
        //     case Enums.WIR_LIST_TYPE.REJECTED_CONTRACTOR:
        //       MenuTitle = 'Rejected WIR List'
        //       break
        //     case Enums.WIR_LIST_TYPE.ONLINE_HISTORY:
        //       MenuTitle = 'My Old WIR'
        //       break
        //     case Enums.WIR_LIST_TYPE.QA_APPROVAL_PENDING:
        //       MenuTitle = 'Quality Pending WIR List'
        //       break
        //   }
        //   return {
        //     title: MenuTitle,
        //   }
        // }}
      />
      <Stack.Screen
        name="WIRNew_Step2"
        component={WIRNewStep2}
        options={{
          title: 'WIR Details',
        }}
      />

      {/* ==== NC ==== */}
      <Stack.Screen
        name="NCNew"
        component={NCNew}
        options={{
          title: 'NC Details',
        }}
      />
      <Stack.Screen
        name="NCRemarks"
        component={NCRemarks}
        options={{
          title: 'NC Details',
        }}
      />
      <Stack.Screen
        name="NCNew_Step2"
        component={NCNewStep2}
        options={{
          title: 'NC Details',
        }}
      />
      <Stack.Screen
        name="NCFaitAccompli"
        component={NCFaitAccompli}
        options={{
          title: 'NC Fait Accompli',
        }}
      />
      <Stack.Screen name={RouteName.NCCheckStatus} component={NCCheckStatus} />
      <Stack.Screen
        name="NCList"
        component={NCList}
        options={({route, navigation}) => {
          let MenuTitle = 'NC List';
          switch (route.params?.type) {
            case Enums.NC_LIST_TYPE.OFFLINE_ENTRY:
              MenuTitle = 'Draft NC';
              break;
            case Enums.NC_LIST_TYPE.PENDING_ENTRY_CONTRACTOR:
              MenuTitle = 'Pending NC List';
              break;
            case Enums.NC_LIST_TYPE.PENDING_VERIFICATION_PMC:
              MenuTitle = 'Pending Compliance List';
              break;
            case Enums.NC_LIST_TYPE.REJECTED_CONTRACTOR:
              MenuTitle = 'Rejected NC List';
              break;
            case Enums.NC_LIST_TYPE.QA_APPROVAL_PENDING:
              MenuTitle = 'Quality Pending NC List';
              break;
            case Enums.NC_LIST_TYPE.ONLINE_HISTORY:
              MenuTitle = 'My Old NC';
              break;
          }
          return {
            title: MenuTitle,
          };
        }}
      />

      {/* ==== AUDIT ==== */}
      <Stack.Screen
        name="AUDITNew"
        component={AuditNew}
        options={{
          title: 'Audit Details',
        }}
      />
      <Stack.Screen
        name="UPCOMINGAudit"
        component={AuditPlanner}
        options={{
          title: 'Audit Planner',
        }}
      />

      <Stack.Screen
        name="AUDITList"
        component={AuditList}
        options={({route, navigation}) => {
          let MenuTitle = 'Audit List';
          switch (route.params?.type) {
            case Enums.AUDIT_LIST_TYPE.OFFLINE_ENTRY:
              MenuTitle = 'Draft Audit';
              break;
            case Enums.AUDIT_LIST_TYPE.PENDING_VERIFICATION_PMC:
              MenuTitle = 'Pending Audit Approval List';
              break;
            case Enums.AUDIT_LIST_TYPE.REJECTED_CONTRACTOR:
              MenuTitle = 'Rejected Audit List';
              break;
            case Enums.AUDIT_LIST_TYPE.ONLINE_HISTORY:
              MenuTitle = 'My Old Audit';
              break;
          }
          return {
            title: MenuTitle,
          };
        }}
      />
      <Stack.Screen
        name="AUDITNew_Step2"
        component={AuditNewStep2}
        options={{
          title: 'Audit Details',
        }}
      />
      <Stack.Screen
        name="AUDITRemarks"
        component={AuditRemarks}
        options={{
          title: 'Audit Details',
        }}
      />

      <Stack.Screen
        name={RouteName.AuditDraftCheckList}
        component={AuditDraftCheckList}
        options={{
          title: 'Audit Details',
        }}
      />

      {/* ==== PM Check Failed ==== */}
      <Stack.Screen
        name="PMCheckFailedNew"
        component={PMCheckFailedNew}
        options={{
          title: 'Q-Hour Failed Details',
        }}
      />
      <Stack.Screen
        name="PMCheckFailedRemarks"
        component={PMCheckFailedRemarks}
        options={{
          title: 'Q-Hour Failed Details',
        }}
      />
      <Stack.Screen
        name="PMCheckFailedNew_Step2"
        component={PMCheckFailedNewStep2}
        options={{
          title: 'PMCheck Failed Details',
        }}
      />
      <Stack.Screen
        name="PMCheckFailedList"
        component={PMCheckFailedList}
        options={({route, navigation}) => {
          let MenuTitle = 'Q-Hour Failed List';
          switch (route.params?.type) {
            case Enums.PMCHECKFAIL_LIST_TYPE.OFFLINE_ENTRY:
              MenuTitle = 'Draft Q-Hour Failed';
              break;
            case Enums.PMCHECKFAIL_LIST_TYPE.PENDING_ENTRY_CONTRACTOR:
              MenuTitle = 'Pending Q-Hour Failed List';
              break;
            case Enums.PMCHECKFAIL_LIST_TYPE.PENDING_VERIFICATION_PMC:
              MenuTitle = 'Pending Q-Hour List';
              break;
            case Enums.PMCHECKFAIL_LIST_TYPE.REJECTED_CONTRACTOR:
              MenuTitle = 'Rejected Q-Hour NC List';
              break;
            case Enums.PMCHECKFAIL_LIST_TYPE.ONLINE_HISTORY:
              MenuTitle = 'My Old Q-Hour Failed';
              break;
          }
          return {
            title: MenuTitle,
          };
        }}
      />
      {/* snagg  */}
      <Stack.Screen
        name="SNAGGINGNew"
        component={SnaggingNew}
        options={{
          title: 'Snagging Details',
        }}
      />
      <Stack.Screen
        name="SNAGGINGList"
        component={SnaggingList}
        options={({route, navigation}) => {
          let MenuTitle = 'Snagging List';
          switch (route.params?.type) {
            case Enums.SNAGGING_LIST_TYPE.OFFLINE_ENTRY:
              MenuTitle = 'Draft Snagging';
              break;
            case Enums.SNAGGING_LIST_TYPE.PENDING_VERIFICATION_PMC:
              MenuTitle = 'Pending Snagging Approval List';
              break;
            case Enums.SNAGGING_LIST_TYPE.REJECTED_CONTRACTOR:
              MenuTitle = 'Rejected Snagging List';
              break;
          }
          return {
            title: MenuTitle,
          };
        }}
      />
      <Stack.Screen
        name="SNAGGINGNew_Step2"
        component={SnaggingNewStep2}
        options={{
          title: 'Snagging Details',
        }}
      />
      <Stack.Screen
        name="SNAGGINGRemarks"
        component={SnaggingRemarks}
        options={{
          title: 'Snagging Details',
        }}
      />

      {/* ==== PM Check ==== */}
      <Stack.Screen
        name="PMCHECKNew"
        component={PMCheckNew}
        options={{
          title: 'PM Check Details',
        }}
      />
      <Stack.Screen
        name="PMCHECKList"
        component={PMCheckList}
        options={({route, navigation}) => {
          let MenuTitle = 'PM Check List';
          switch (route.params?.type) {
            case Enums.PMCHECK_LIST_TYPE.OFFLINE_ENTRY:
              MenuTitle = 'Draft PM Check';
              break;
          }
          return {
            title: MenuTitle,
          };
        }}
      />
      <Stack.Screen
        name="PMCHECKNew_Step2"
        component={PMCheckStep2}
        options={{
          title: 'PM Check Details',
        }}
      />
      {/* ==== Architect Q-Hour ==== */}

      <Stack.Screen
        name="ArchitectQHourNew"
        component={ArchitectQHourNew}
        options={{
          title: 'Design Q-Hour Details',
        }}
      />
      <Stack.Screen
        name="ArchitectQHourList"
        component={ArchitectQHourList}
        options={({route, navigation}) => {
          let MenuTitle = 'Design Q-Hour List';
          switch (route.params?.type) {
            case Enums.PMCHECK_LIST_TYPE.OFFLINE_ENTRY:
              MenuTitle = 'Draft Design Q-Hour';
              break;
          }
          return {
            title: MenuTitle,
          };
        }}
      />
      <Stack.Screen
        name="ArchitectQHourNew_Step2"
        component={ArchitectQHourStep2}
        options={{
          title: 'Design Q-Hour Details',
        }}
      />

      {/* ==== CH Check ==== */}

      <Stack.Screen
        name="CHCHECKNew"
        component={CHCheckNew}
        options={{
          title: 'CH Check Details',
        }}
      />
      <Stack.Screen
        name="CHCHECKList"
        component={CHCheckList}
        options={({route, navigation}) => {
          let MenuTitle = 'CH Check List';
          switch (route.params?.type) {
            case Enums.CHCHECK_LIST_TYPE.OFFLINE_ENTRY:
              MenuTitle = 'Draft CH Check';
              break;
          }
          return {
            title: MenuTitle,
          };
        }}
      />
      <Stack.Screen
        name="CHCHECKNew_Step2"
        component={CHCheckNewStep2}
        options={{
          title: 'CH Check Details',
        }}
      />

      {/* ==== OH Check ==== */}
      <Stack.Screen
        name="OHCHECKNew"
        component={OHCheckNew}
        options={{
          title: 'OH Check Details',
        }}
      />
      <Stack.Screen
        name="OHCHECKList"
        component={OHCheckList}
        options={({route, navigation}) => {
          let MenuTitle = 'OH Check List';
          switch (route.params?.type) {
            case Enums.OHCHECK_LIST_TYPE.OFFLINE_ENTRY:
              MenuTitle = 'Draft OH Check';
              break;
          }
          return {
            title: MenuTitle,
          };
        }}
      />
      <Stack.Screen
        name="OHCHECKNew_Step2"
        component={OHCheckNewStep2}
        options={{
          title: 'OH Check Details',
        }}
      />

      <Stack.Screen
        name="CCCHECKNew"
        component={CCCheckNew}
        options={{
          title: 'CC Check Details',
        }}
      />
      <Stack.Screen
        name="CCCHECKList"
        component={CCCheckList}
        options={({route, navigation}) => {
          let MenuTitle = 'CC Check List';
          switch (route.params?.type) {
            case Enums.CCCHECK_LIST_TYPE.OFFLINE_ENTRY:
              MenuTitle = 'Draft CC Check';
              break;
          }
          return {
            title: MenuTitle,
          };
        }}
      />
      <Stack.Screen
        name="CCCHECKNew_Step2"
        component={CCCheckStep2}
        options={{
          title: 'CC Check Details',
        }}
      />

      {/* === PD Q-Hour === */}

      <Stack.Screen
        name={RouteName.PDCheckNew}
        component={PDCheckNew}
        options={{
          title: 'PD Check Details',
        }}
      />
      <Stack.Screen
        name={RouteName.PDCheckList}
        component={PDCheckList}
        options={({route, navigation}) => {
          let MenuTitle = 'PD Check List';
          switch (route.params?.type) {
            case Enums.PDCHECK_LIST_TYPE.OFFLINE_ENTRY:
              MenuTitle = 'Draft PD Check';
              break;
          }
          return {
            title: MenuTitle,
          };
        }}
      />
      <Stack.Screen
        name={RouteName.PDCheckNew_Step2}
        component={PDCheckStep2}
        options={{
          title: 'PD Check Details',
        }}
      />

      <Stack.Screen
        name={RouteName.RHCheckNew}
        component={RHCheckNew}
        options={{
          title: 'RH Check Details',
        }}
      />
      <Stack.Screen
        name={RouteName.RHCheckList}
        component={RHCheckList}
        options={({route, navigation}) => {
          let MenuTitle = 'RH Check List';
          switch (route.params?.type) {
            case Enums.RHCHECK_LIST_TYPE.OFFLINE_ENTRY:
              MenuTitle = 'Draft RH Check';
              break;
          }
          return {
            title: MenuTitle,
          };
        }}
      />
      <Stack.Screen
        name={RouteName.RHCheckNew_Step2}
        component={RHCheckStep2}
        options={{
          title: 'RH Check Details',
        }}
      />

      {/* === ZCEO Q-Hour === */}

      <Stack.Screen
        name={RouteName.ZCEOCheckNew}
        component={ZCEOCheckNew}
        options={{
          title: 'ZCEO Check Details',
        }}
      />
      <Stack.Screen
        name={RouteName.ZCEOCheckList}
        component={ZCEOCheckList}
        options={({route, navigation}) => {
          let MenuTitle = 'ZCEO Check List';
          switch (route.params?.type) {
            case Enums.ZCEOCHECK_LIST_TYPE.OFFLINE_ENTRY:
              MenuTitle = 'Draft ZCEO Check';
              break;
          }
          return {
            title: MenuTitle,
          };
        }}
      />
      <Stack.Screen
        name={RouteName.ZCEOCheckNew_Step2}
        component={ZCEOCheckStep2}
        options={{
          title: 'ZCEO Check Details',
        }}
      />

      {/* pd reviews list  */}

      <Stack.Screen
        name={RouteName.PDProjectList}
        component={PDProjectList}
        options={{
          title: 'PD Project List',
        }}
      />

      <Stack.Screen
        name={RouteName.PDReviewsNew}
        component={PDReviewsNew}
        options={{
          title: 'PD Review Details',
        }}
      />
      <Stack.Screen
        name={RouteName.PDReviewsList}
        component={PDReviewsList}
        options={({route, navigation}) => {
          let MenuTitle = 'PD Review List';
          switch (route.params?.type) {
            case Enums.PDREVIEW_LIST_TYPE.NEW_ENTRY:
              MenuTitle = 'New PD Review';
              break;
            case Enums.PDREVIEW_LIST_TYPE.PENDING_PDREVIEW:
              MenuTitle = 'Pending PD Review list';
              break;
            case Enums.PDREVIEW_LIST_TYPE.PDREVIEW_HISTORY:
              MenuTitle = 'PD Review History';
              break;
          }
          return {
            title: MenuTitle,
          };
        }}
      />
      <Stack.Screen
        name={RouteName.PDReviewsNew_Step2}
        component={PDReviewsNewStep2}
        options={{
          title: 'PD Review History',
        }}
      />

      {/* // geo fence  */}

      <Stack.Screen
        name={RouteName.GeoFenceNew}
        component={GeoFenceNew}
        options={{
          title: 'Create New Geo Fence',
        }}
      />
      <Stack.Screen
        name={RouteName.MapScreen}
        component={Map}
        options={{
          title: 'Map',
        }}
      />
      <Stack.Screen
        name={RouteName.GeoFenceList}
        component={GeoFenceList}
        options={{
          title: 'Draft Geo Fence',
        }}
      />

      <Stack.Screen
        name={RouteName.ViewSop}
        component={ViewSop}
        options={{
          title: 'Play Book',
        }}
      />
      <Stack.Screen
        name={RouteName.SOPList}
        component={SOPList}
        options={{
          title: 'CTQ List',
        }}
      />
      <Stack.Screen name={RouteName.SOPCheckList} component={SOPCheckList} />
    </Stack.Navigator>
  );
};

export default AppNavigator;

const styles = StyleSheet.create({});
