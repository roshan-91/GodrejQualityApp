import React, {useEffect, useRef, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableHighlight,
  TouchableOpacity, 
  Image,
  Alert,
} from 'react-native';
import GlobalStyle, {neoFontFamily} from '../../constants/GlobalStyle';
import PrimaryButton from '../UI/PrimaryButton';
import Enums from '../../constants/Enums';
import * as StringHelper from './../../utils/string.utils';
import PrimaryText from '../UI/PrimaryText';
import {colors, commonStyles} from '../../utils/theme';
import {Swipeable} from 'react-native-gesture-handler';
import {} from 'react-native-vector-icons/';

export default function Demo({
  itemData,
  index,
  onItemOpen,
  onEditPress,
  onDeletePress,
  type,
  onCheckBoxPress,
  onTapSwipeIgonre,
}) {
  let ref = useRef();
  itemData = itemData.item;
  const [detailsVisibility, setDetailsVisibility] = useState(false);
  const toggleVisibility = () => {
    setDetailsVisibility(currData => {
      return !currData;
    });
  };

  let recordStatus = 'Pending';
  let headerBorderColor = colors.info;

  const confirmIgnore = () => {
    Alert.alert(
      'Confirm Ignore',
      'Are you sure you want to ignore this WIR?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Ignore',
          onPress: () => {
            onTapSwipeIgonre(itemData)
          },
          style: 'destructive',
        },
      ],
      {cancelable: true},
    );
  };

  const handleLeftAction = () => {
    return (
      <TouchableOpacity style={styles.leftCard} onPress={confirmIgnore}>
        <Image
          source={require('../../assets/images/trash.png')}
          style={styles.img}
        />
        <PrimaryText isSemiBold>Ignore</PrimaryText>
      </TouchableOpacity>
    );
  };

  useEffect(() => {
    if (itemData.isOpen == false) {
      ref.current.close();
    }
  });

  const onSwipeableWillOpen = () => {
    onItemOpen();
  };

  let buttonGroup = (
    <View
      style={{
        ...styles.body,
        borderBottomWidth: 0,
        justifyContent: 'center',
      }}>
      <PrimaryButton
        title="Inspection"
        buttonStyles={styles.button}
        textStyles={styles.buttonText}
        onPress={()=>onEditPress(itemData)}
      />
    </View>
  );

  return (
    <Swipeable
      ref={ref}
      renderLeftActions={handleLeftAction}
      onSwipeableWillOpen={onSwipeableWillOpen}>
      <View style={styles.root}>
        <View
          style={[
            commonStyles.shadowElevation_2,
            {...styles.header, borderLeftColor: headerBorderColor},
          ]}>
          <View style={styles.card}>
            <View>
              {/* check box view */}
              <View style={styles.checkBox}>
                <View>
                  <TouchableOpacity onPress={toggleVisibility}>
                    <PrimaryText isBold isSizeMedium paddingBottom={4}>
                      {itemData.ProjectName}
                    </PrimaryText>

                    <PrimaryText isSemiBold paddingBottom={4}>
                      {StringHelper.GetMinifiedString(
                        itemData.ActivityName,
                        32,
                      )}
                    </PrimaryText>
                  </TouchableOpacity>
                  <TouchableOpacity></TouchableOpacity>
                </View>
                <TouchableOpacity onPress={onCheckBoxPress}>
                  {itemData.isSelected ? (
                    <Image
                      source={require('../../assets/images/check.png')}
                      style={styles.check}
                    />
                  ) : (
                    <Image
                      source={require('../../assets/images/empty.png')}
                      style={styles.check}
                    />
                  )}
                </TouchableOpacity>
              </View>
              <View style={{flexDirection: 'row'}}>
                <PrimaryText isSizeMedium paddingBottom={4}>
                  {itemData.OnlineDataId ? itemData.OnlineDataId : itemData.Id}
                </PrimaryText>
                <PrimaryText paddingBottom={4}>
                  | {itemData.EntryDate}
                </PrimaryText>
              </View>
            </View>
            {/* <TouchableOpacity style={[styles.radio , {backgroundColor:headerBorderColor }]} /> */}
          </View>
        </View>
        {detailsVisibility && (
          <TouchableHighlight
            style={{backgroundColor: colors.white, paddingHorizontal: 4}}>
            <>
              <View style={styles.body}>
                <PrimaryText numberOfLines={1}>
                  Phase :{' '}
                  <PrimaryText isSemiBold>
                    {StringHelper.GetMinifiedString(itemData.PhaseName, 12)}
                  </PrimaryText>
                </PrimaryText>

                <PrimaryText>
                  Tower :{' '}
                  <PrimaryText isSemiBold>
                    {StringHelper.GetMinifiedString(itemData.TowerName, 12)}
                  </PrimaryText>
                </PrimaryText>
              </View>
              <View style={styles.body}>
                {/* <Text style={styles.bodyText}>Close: {itemData.ClosureDate}</Text> */}
                <PrimaryText>
                  Flat:{' '}
                  <PrimaryText isSemiBold>
                    {StringHelper.GetMinifiedString(itemData.FlatNo, 14)}
                  </PrimaryText>
                </PrimaryText>
                <PrimaryText>
                  Status:{' '}
                  <PrimaryText isSemiBold>
                    {StringHelper.GetMinifiedString(recordStatus, 14)}
                  </PrimaryText>
                </PrimaryText>
              </View>
              <View style={styles.body}>
                <PrimaryText>
                  Location:{' '}
                  <PrimaryText isSemiBold>
                    {itemData.MasterLocation}
                  </PrimaryText>
                </PrimaryText>
              </View>
              <View style={{...styles.body}}>
                <PrimaryText>
                  Contractor :
                  <PrimaryText isSemiBold>
                    {' '}
                    {itemData.ContractorName}
                  </PrimaryText>
                </PrimaryText>
              </View>
              <View style={{...styles.body}}>
                <PrimaryText>
                  Activity :{' '}
                  <PrimaryText isSemiBold>{itemData.ActivityName}</PrimaryText>
                </PrimaryText>
              </View>
              {buttonGroup}
            </>
          </TouchableHighlight>
        )}
      </View>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,

    borderRadius: 4,
  },
  header: {
    backgroundColor: colors.white,
    paddingHorizontal: 10,
    paddingVertical: 8,
    justifyContent: 'space-between',
    borderRadius: 4,
    borderLeftWidth: 6,
  },

  headerTextSecondary: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: 'open-sans-bold',
    fontSize: 16,
  },
  body: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderColor: '#CDCDCD',
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bodyText: {
    color: GlobalStyle.Colors.Accent,
    fontFamily: 'open-sans',
    fontSize: 16,
  },
  bodyTextBold: {
    color: GlobalStyle.Colors.Accent,
    fontFamily: 'open-sans-bold',
    fontSize: 16,
  },
  button: {
    // backgroundColor: GlobalStyle.Colors.Accent,
    borderRadius: 4,
    width: '48%',
    alignSelf: 'center',

    paddingVertical: 8,

    marginVertical: 4,
  },
  buttonText: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: neoFontFamily.semibold,
    fontSize: 16,
  },
  buttonDelete: {
    backgroundColor: 'transparent',
    borderRadius: 8,
    width: '48%',
    alignSelf: 'center',
    borderColor: GlobalStyle.Colors.Error,
    borderWidth: 1.2,
    paddingVertical: 8,
    marginVertical: 4,
  },
  buttonTextDelete: {
    color: GlobalStyle.Colors.Error,
    fontFamily: 'open-sans',
    fontSize: 16,
  },
  buttonSecondary: {
    backgroundColor: 'transparent',
    borderRadius: 3,
    width: '48%',
    alignSelf: 'center',
    borderColor: GlobalStyle.Colors.Accent,
    borderWidth: 1.5,
    padding: 3,
  },
  buttonTextSecondary: {
    color: GlobalStyle.Colors.Accent,
    fontFamily: 'open-sans',
    fontSize: 20,
  },
  onlineStatusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  onlineIndicator: {
    minHeight: 20,
    minWidth: 20,
    borderRadius: 20,
  },
  card: {
    flexDirection: 'row',
  },
  radio: {
    height: 12,
    width: 12,
    borderWidth: 0.2,
    position: 'absolute',
    top: 0,
    right: 0,
    borderRadius: 18,
  },
  leftCard: {
    width: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  img: {
    objectFit: 'contain',
    height: 24,
    width: 24,
  },
  check: {
    height: 24,
    width: 24,
    objectFit: 'contain',
  },
  checkBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',

    width: '100%',
  },
});
