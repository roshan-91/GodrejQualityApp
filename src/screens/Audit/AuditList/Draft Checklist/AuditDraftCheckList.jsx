import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import useDraftChecklist from './useAuditDraftChecklist';
import SafeView from '../../../../components/UI/SafeView';
import Header from '../../../../components/UI/Header';
import PrimaryText from '../../../../components/UI/PrimaryText';
import {colors, commonStyles} from '../../../../utils/theme';

const AuditDraftCheckList = () => {
  const [checklist, isLoading, handleUpload, btnIsLoading] =
    useDraftChecklist();

  let mainContent = (
    <>
      <PrimaryText isSemiBold>
        You will need to upload them using a high-speed internet connection for
        optimal performance.
      </PrimaryText>
      <TouchableOpacity
        style={styles.btn}
        disabled={btnIsLoading}
        onPress={handleUpload}>
        {!btnIsLoading ? (
          <PrimaryText isWhite isSemiBold>
            Upload
          </PrimaryText>
        ) : (
          <ActivityIndicator color={colors.white} animating />
        )}
      </TouchableOpacity>
      {checklist.length == 0 ? (
        <PrimaryText isCenter isSemiBold paddingTop={32}>
          No data found
        </PrimaryText>
      ) : (
        <View style={{marginBottom: 100}}>
          <FlatList
            data={checklist}
            renderItem={({item, index}) => {
              let backgroundColor = colors.green;
              if (item.Answer == 'FAIL') {
                backgroundColor = colors.error;
              }

              return (
                <View style={styles.card}>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    }}>
                    <PrimaryText isSemiBold>{item.GroupName}</PrimaryText>
                    <View
                      style={[
                        styles.innerCard,
                        {backgroundColor: backgroundColor},
                        commonStyles.shadowElevation_5,
                      ]}>
                      <PrimaryText size_10 isWhite>
                        {item.Answer}
                      </PrimaryText>
                    </View>
                  </View>
                  <PrimaryText>{item.ItemId}</PrimaryText>
                  <PrimaryText>{item.ItemName}</PrimaryText>
                </View>
              );
            }}
          />
        </View>
      )}
    </>
  );
  return (
    <SafeView style={styles.root}>
      <Header title={'Draft Audit Checklist'} />

      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size={30} color={colors.pri} />
          <PrimaryText
            isCenter
            paddingTop={20}
            isColor={colors.black}
            isSemiBold>
            Data is Loading Please Wait...
          </PrimaryText>
        </View>
      ) : (
        <View style={styles.container}>{mainContent}</View>
      )}
    </SafeView>
  );
};

export default AuditDraftCheckList;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    padding: 16,
    paddingBottom: 100,
  },
  card: {
    borderWidth: 1,
    borderColor: colors.pri,
    marginTop: 12,
    padding: 12,
    borderRadius: 8,
    backgroundColor: colors.white,
  },
  innerCard: {padding: 4, borderRadius: 4, paddingHorizontal: 8},
  loader: {
    justifyContent: 'center',
    flex: 1,
    alignItems: 'center',
  },
  btn: {
    marginVertical: 8,
    padding: 6,
    backgroundColor: colors.btn,
    width: 120,
    alignItems: 'center',
    borderRadius: 8,
  },
});
