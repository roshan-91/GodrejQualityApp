import {FlatList, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import useWIRQualityList from './useWIRQualityList';
import SafeView from '../../../components/UI/SafeView';
import Header from '../../../components/UI/Header';
import PrimaryText from '../../../components/UI/PrimaryText';
import PrimaryDropdown from '../../../components/UI/PrimaryDropdown';
import Checkbox from '../../../components/UI/Checkbox';
import Demo from '../../../components/WIRList_Item/Demo';

const WIRQualityList = () => {
  const [activitiesData, wirDataList, onItemOpen] = useWIRQualityList();
  return (
    <SafeView style={styles.root}>
      <Header title={'WIR Quality List'} />
      <View style={styles.mainContainer}>
        <PrimaryText isSemiBold>
          Please note: The following WIR(s) have already been approved. You may
          choose to ignore them, or if necessary, you can reject them from the
          list below.
        </PrimaryText>
        <Checkbox
          data={activitiesData}
          onSelectActivity={() => console.log('sdlfakj')}
          onSelectName={() => console.log('sdflkj')}
          label={'Filter Activities'}
        />
        <View>
          <FlatList
            data={wirDataList}
            renderItem={({item, index}) => {
              return (
                <View style={{marginTop: 12}}>
                  <Demo
                    itemData={{item}}
                    onItemOpen={() => onItemOpen(index)}
                  />
                </View>
              );
            }}
          />
        </View>
      </View>
    </SafeView>
  );
};

export default WIRQualityList;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  mainContainer: {
    padding: 16,
  },
});
