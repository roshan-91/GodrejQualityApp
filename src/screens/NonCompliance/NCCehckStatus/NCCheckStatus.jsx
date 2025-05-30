import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import React, {useState} from 'react';
import Header from '../../../components/UI/Header';
import SafeView from '../../../components/UI/SafeView';
import PrimaryText from '../../../components/UI/PrimaryText';
import {colors, commonStyles} from '../../../utils/theme';
import PrimaryInput from '../../../components/UI/PrimaryInput';
import PrimaryButton from '../../../components/UI/PrimaryButton';
import GlobalStyle from '../../../constants/GlobalStyle';
import {handleError} from '../../../utils/flashMsg';
import * as NcDownloadServices from '../../../services/NcDownload.service';

const NCCheckStatus = () => {
  const [id, setId] = useState('');
  const [ncData, setNcData] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const onNextPress = async () => {
    if (!id || id.trim() === '') {
      handleError(
        'Almost there!',
        'Please enter your NC ID so we can check the status.',
      );
      return;
    }

    setIsLoading(true);

    try {
      const data = await NcDownloadServices.downloadNcStatus(id);

      setNcData(data.ncData[0] || '');
    } catch (err) {
      handleError('Error', err.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDateTime = isoString => {
    if (!isoString) return '';
    const date = new Date(isoString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const renderNCDetails = () => (
    <View style={[styles.infoCard, commonStyles.shadowElevation_5]}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingBottom: 12,
        }}>
        <TouchableOpacity style={styles.btn}>
          <PrimaryText isSemiBold isWhite>
            {ncData?.status}
          </PrimaryText>
        </TouchableOpacity>
        <PrimaryText>{formatDateTime(ncData?.updatedOn)}</PrimaryText>
      </View>

      <PrimaryText isSemiBold isColor={colors.pri}>
        NC ID: {ncData?.ncRecordId}
      </PrimaryText>

      <PrimaryText isSemiBold>Project: {ncData?.projectName}</PrimaryText>
      <PrimaryText isSemiBold>Phase: {ncData?.phaseName}</PrimaryText>
      <PrimaryText isSemiBold>Tower: {ncData?.towerName}</PrimaryText>
      <PrimaryText isSemiBold>Floor: {ncData?.floorName}</PrimaryText>
      <PrimaryText isSemiBold>Flat: {ncData?.flatName}</PrimaryText>
      <PrimaryText isSemiBold paddingTop={8}>
        Inserted date: {formatDateTime(ncData?.insertedOn)}
      </PrimaryText>
    </View>
  );

  const loadingContent = () => (
    <View style={{paddingTop: 32}}>
      <ActivityIndicator size="large" color={colors.pri} />
      <PrimaryText isCenter>Loading NC data...</PrimaryText>
    </View>
  );

  return (
    <View style={styles.root}>
      <SafeView>
        <Header title={'NC Check Status'} />
        <ScrollView>
          <View style={styles.main}>
            <PrimaryText isSemiBold>
              Check the status of your NC (Non-Conformance) here.
            </PrimaryText>

            <PrimaryInput
              customStyle={styles.inputStyles}
              invalid={false}
              textInputConfig={{
                placeholder: 'Enter NC ID',
                autoCapitalize: 'sentences',
                autoCorrect: true,
                keyboardType: 'number-pad',
                onChangeText: e => setId(e),
                value: id,
              }}
            />

            <PrimaryButton
              title="View NC Details"
              buttonStyles={styles.button}
              textStyles={{
                color: GlobalStyle.Colors.Secondary,
                fontFamily: 'open-sans-bold',
              }}
              onPress={onNextPress}
              isLoading={isLoading}
            />

            {isLoading ? (
              loadingContent()
            ) : ncData ? (
              renderNCDetails()
            ) : (
              <PrimaryText isSemiBold isCenter paddingTop={32}>
                {id.trim() !== ''
                  ? 'No data found for the provided NC ID.'
                  : 'Enter your NC ID to view status.'}
              </PrimaryText>
            )}
          </View>
        </ScrollView>
      </SafeView>
    </View>
  );
};

export default NCCheckStatus;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  main: {
    margin: 16,
  },
  button: {
    backgroundColor: colors.btn,
    marginTop: 30,
    paddingHorizontal: 30,
    borderRadius: 3,
    width: '70%',
    alignSelf: 'center',
  },
  container: {
    paddingVertical: 20,
  },
  infoCard: {
    backgroundColor: colors.white,
    borderRadius: 4,
    padding: 8,
    marginVertical: 12,
  },
  itemCard: {
    marginVertical: 12,
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 4,
  },
  btn: {
    backgroundColor: colors.pri,
    padding: 4,
    width: 100,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  },
});
