import React, { useState } from "react";
import { StyleSheet, Text, View, TouchableHighlight } from "react-native";
import GlobalStyle, { neoFontFamily } from "./../../constants/GlobalStyle";
import PrimaryButton from "../UI/PrimaryButton";
import Enums from "./../../constants/Enums";
import * as DateTimeHelper from "./../../utils/datetime.utils";
import * as StringHelper from "./../../utils/string.utils";
import PrimaryText from "../UI/PrimaryText";

export default function NCList_Item({
  itemData,
  onEditPress,
  onDeletePress,
  onAddRemarksPress,
  type,
}) {
  itemData = itemData.item;
  const [detailsVisibility, setDetailsVisibility] = useState(false);
  const toggleVisibility = () => {
    setDetailsVisibility((currData) => {
      return !currData;
    });
  };

  const onlineIndicatorColor = {
    backgroundColor:
      itemData.IsOnlineUploaded === 1
        ? GlobalStyle.Colors.Success
        : GlobalStyle.Colors.Error,
  };

  let recordStatus = "NC Pending";
  let headerBorderColor = GlobalStyle.Colors.Yellow;
  if (
    itemData.ENTRY_TYPE === Enums.NC_ENTRY_TYPE.OFFLINE_ENTRY ||
    itemData.ENTRY_TYPE === Enums.NC_ENTRY_TYPE.ONLINE_HISTORY
  ) {
    headerBorderColor = GlobalStyle.Colors.Success;
  }
  if (itemData.ENTRY_TYPE === Enums.NC_ENTRY_TYPE.ONLINE_HISTORY) {
    recordStatus = "ADDED";
    /*
        
        ADDED: 1,  
        REJECTED: 2,
        APPROVED: 3,
        COMPLIANCE: 4,
        RE_REJECTED: 5,    
        */
    if (itemData.ONLINE_STATUS === 2) {
      recordStatus = "REJECTED";
    }
    if (itemData.ONLINE_STATUS === 3) {
      recordStatus = "APPROVED";
    }
    if (itemData.ONLINE_STATUS === 4) {
      recordStatus = "COMPLIANCE";
    }
    if (itemData.ONLINE_STATUS === 5) {
      recordStatus = "RE_REJECTED";
    }
  }
  if (
    itemData.ENTRY_TYPE === Enums.NC_ENTRY_TYPE.DOWNLOADED_CONTRACTOR &&
    itemData.RootCause.length > 0
  ) {
    recordStatus = "Review Pending";
    headerBorderColor = GlobalStyle.Colors.Success;
  }
  if (itemData.ENTRY_TYPE === Enums.NC_ENTRY_TYPE.DOWNLOADED_PMC) {
    recordStatus = "Review Pending";
    if (itemData.FinalStatus != -1) {
      if (itemData.FinalStatus === 0) {
        recordStatus = "NC Rejected";
        headerBorderColor = GlobalStyle.Colors.Error;
      }
      if (itemData.FinalStatus === 1) {
        recordStatus = "NC Approved";
        headerBorderColor = GlobalStyle.Colors.Success;
      }
    }
  }
  if (itemData.ENTRY_TYPE === Enums.NC_ENTRY_TYPE.QA_APPROVAL_PENDING) {
    recordStatus = "Review Pending"; // IsQAApproved: data.IsQAApproved,
    if (itemData.IsQAApproved != -1) {
      if (itemData.IsQAApproved === 0) {
        recordStatus = "NC Rejected";
        headerBorderColor = GlobalStyle.Colors.Error;
      }
      if (itemData.IsQAApproved === 1) {
        recordStatus = "NC Approved";
        headerBorderColor = GlobalStyle.Colors.Success;
      }
    }
  }
  if (itemData.ENTRY_TYPE === Enums.NC_ENTRY_TYPE.REJECTED_CONTRACTOR) {
    recordStatus = "NC Rejected";
    if (itemData.ReFixed === 1) {
      headerBorderColor = GlobalStyle.Colors.Success;
    }
  }

  let buttonGroup = (
    <View style={{ ...styles.body, borderBottomWidth: 0 }}>
      <PrimaryButton
        title="Delete"
        buttonStyles={styles.buttonDelete}
        textStyles={styles.buttonTextDelete}
        onPress={onDeletePress.bind(this, itemData)}
      />
      <PrimaryButton
        title="Edit"
        buttonStyles={styles.button}
        textStyles={styles.buttonText}
        onPress={onEditPress.bind(this, itemData)}
      />
    </View>
  );

  if (type === Enums.NC_LIST_TYPE.PENDING_ENTRY_CONTRACTOR) {
    buttonGroup = (
      <View
        style={{
          ...styles.body,
          borderBottomWidth: 0,
          justifyContent: "center",
        }}
      >
        <PrimaryButton
          title="View Details"
          buttonStyles={styles.button}
          textStyles={styles.buttonText}
          onPress={onEditPress.bind(this, itemData)}
        />
        {/* <PrimaryButton
                    title="Fix NC"
                    buttonStyles={styles.buttonSecondary}
                    textStyles={styles.buttonTextSecondary}
                    onPress={onAddRemarksPress.bind(this, itemData)}
                /> */}
      </View>
    );
  }

  if (type === Enums.NC_LIST_TYPE.ONLINE_HISTORY) {
    buttonGroup = (
      <View
        style={{
          ...styles.body,
          borderBottomWidth: 0,
          justifyContent: "center",
        }}
      >
        <PrimaryButton
          title="View Details"
          buttonStyles={styles.button}
          textStyles={styles.buttonText}
          onPress={onEditPress.bind(this, itemData)}
        />
      </View>
    );
  }

  if (type === Enums.NC_LIST_TYPE.PENDING_VERIFICATION_PMC) {
    buttonGroup = (
      <>
        <View
          style={{
            ...styles.body,
            borderBottomWidth: 0,
            justifyContent: "center",
          }}
        >
          <PrimaryButton
            title="Verify Fixed NC"
            buttonStyles={{ ...styles.button, width: "60%" }}
            textStyles={{ ...styles.buttonText }}
            onPress={onEditPress.bind(this, itemData)}
          />
        </View>
      </>
    );
  }

  if (type === Enums.NC_LIST_TYPE.QA_APPROVAL_PENDING) {
    buttonGroup = (
      <>
        <View
          style={{
            ...styles.body,
            borderBottomWidth: 0,
            justifyContent: "center",
          }}
        >
          <PrimaryButton
            title="Approve Fixed NC"
            buttonStyles={{ ...styles.button, width: "60%" }}
            textStyles={{ ...styles.buttonText }}
            onPress={onEditPress.bind(this, itemData)}
          />
        </View>
      </>
    );
  }

  if (type === Enums.NC_LIST_TYPE.REJECTED_CONTRACTOR) {
    buttonGroup = (
      <>
        <View
          style={{
            ...styles.body,
            borderBottomWidth: 0,
            justifyContent: "center",
          }}
        >
          <PrimaryButton
            title="Fix It"
            buttonStyles={{ ...styles.button, width: "60%" }}
            textStyles={{ ...styles.buttonText }}
            onPress={onEditPress.bind(this, itemData)}
          />
        </View>
      </>
    );
  }

  let moduleType = "";
  if (+itemData?.Category == 1) {
    moduleType = "PM Q-Hour";
  }
  if (+itemData?.Category == 2) {
    moduleType = "CH Q-Hour";
  }
  if (+itemData?.Category == 3) {
    moduleType = "OH Q-Hour";
  }
  if (+itemData?.Category == 4) {
    moduleType = "Architect Q-Hour";
  }
  if (+itemData?.Category == 5) {
    moduleType = "CC Q-Hour";
  }
  if (+itemData?.Category == 6) {
    moduleType = "PD Q-Hour";
  }
  if (+itemData?.Category == 7) {
    moduleType = "RH Q-Hour";
  }
  if (+itemData?.Category == 8) {
    moduleType = "ZCEO Q-Hour";
  }
  if (+itemData?.Category == 9) {
    moduleType = "Audit Q-Hour";
  }

  return (
    <View style={styles.root}>
      <TouchableHighlight
        style={{ ...styles.header, borderBottomColor: headerBorderColor }}
        onPress={toggleVisibility}
      >
        <>
          <View  >
            <PrimaryText isWhite isSemiBold isSizeMedium paddingBottom={4}>
              {itemData.ProjectName}
            </PrimaryText>
            <PrimaryText isWhite paddingBottom={4}>
              {StringHelper.GetMinifiedString(itemData.ActivityName, 18)}
            </PrimaryText>
          </View>
          <View>
            <PrimaryText isWhite isSemiBold isSizeMedium paddingBottom={4}>
              ID : {itemData.OnlineDataId ? itemData.OnlineDataId : itemData.Id}
            </PrimaryText>
            <PrimaryText isWhite isSemiBold paddingBottom={4}>
              Date : {itemData.InsertedOn ?itemData.InsertedOn : itemData.ClosureDate }
            </PrimaryText>
          </View>
        </>
      </TouchableHighlight>
      {detailsVisibility && (
        <TouchableHighlight>
          <>
            <View style={styles.body}>
              <PrimaryText isSemiBold>Phase : {itemData.PhaseName}</PrimaryText>
              <PrimaryText isSemiBold>Tower : {itemData.TowerName}</PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText isSemiBold>Flat: {itemData.FlatNo}</PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText isSemiBold>
                Location: {itemData.MasterLocation}
              </PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText isSemiBold>
                Close By:{" "}
                {DateTimeHelper.RemoveYearFromDate(itemData.ClosureDate)}
              </PrimaryText>
              <PrimaryText isSemiBold>Status: {recordStatus}</PrimaryText>
            </View>
            <View style={{ ...styles.body }}>
              <PrimaryText isSemiBold>
                Contractor : {itemData.ContractorName}
              </PrimaryText>
              {/* <View style={styles.onlineStatusContainer}>
                                <Text style={styles.bodyText}>Online: </Text>
                                <View style={{ ...styles.onlineIndicator, ...onlineIndicatorColor }}></View>
                            </View> */}
            </View>
            <View style={{ ...styles.body }}>
              <PrimaryText isSemiBold>
                Activity : {itemData.ActivityName}
              </PrimaryText>
            </View>

            <View style={{ ...styles.body }}>
              <PrimaryText isSemiBold>Q hour-type : {moduleType}</PrimaryText>
            </View>

            {type === Enums.NC_LIST_TYPE.REJECTED_CONTRACTOR && (
              <View style={styles.body}>
                <PrimaryText isSemiBold isDanger>
                  Reason: {itemData.RejectionReason}
                </PrimaryText>
              </View>
            )}
            {buttonGroup}
          </>
        </TouchableHighlight>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "white",
    borderColor: "#2e3131",
    borderWidth: 1,
    borderRadius: 5,
  },
  header: {
    backgroundColor: "#2e3131",
    //backgroundColor: '#353b48',
    //backgroundColor: GlobalStyle.Colors.Primary,
    paddingHorizontal: 10,
    paddingVertical: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 3,
    borderBottomColor: GlobalStyle.Colors.Error,
    borderBottomWidth: 5,
  },
  headerTextPrimary: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: "open-sans-bold",
    fontSize: 18,
    paddingBottom: 5,
    borderBottomColor: "#CCCCCC",
    borderBottomWidth: 1,
  },
  headerTextSecondary: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: "open-sans",
    fontSize: 16,
  },
  body: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderColor: "#CDCDCD",
    borderBottomWidth: 2,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bodyText: {
    color: GlobalStyle.Colors.Accent,
    fontFamily: "open-sans-bold",
    fontSize: 16,
  },
  button: {
    backgroundColor: GlobalStyle.Colors.Accent,
    borderRadius: 8,
    width: "48%",
    alignSelf: "center",
    borderColor: GlobalStyle.Colors.Accent,
    borderWidth: 1.2,
    paddingVertical: 8,

    marginVertical: 4,
  },
  buttonText: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: neoFontFamily.semibold,
    fontSize: 16,
  },
  buttonDelete: {
    backgroundColor: "transparent",
    borderRadius: 3,
    width: "48%",
    alignSelf: "center",
    borderColor: GlobalStyle.Colors.Error,
    borderWidth: 1.2,
    paddingVertical: 8,

    marginVertical: 4,
  },
  buttonTextDelete: {
    color: GlobalStyle.Colors.Error,
    fontFamily: neoFontFamily.semibold,
    fontSize: 16,
  },
  buttonSecondary: {
    backgroundColor: "transparent",
    borderRadius: 3,
    width: "48%",
    alignSelf: "center",
    borderColor: GlobalStyle.Colors.Accent,
    borderWidth: 1.5,
    padding: 3,
  },
  buttonTextSecondary: {
    color: GlobalStyle.Colors.Accent,
    fontFamily: "open-sans",
    fontSize: 20,
  },
  onlineStatusContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  onlineIndicator: {
    minHeight: 20,
    minWidth: 20,
    borderRadius: 20,
  },
});
