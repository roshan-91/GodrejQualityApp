import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  FlatList,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import PrimaryText from './PrimaryText';
import GlobalStyle from '../../constants/GlobalStyle';
import * as stringManifest from '../../utils/string.utils';

import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../utils/theme';

const PrimaryCheckBox = ({
  data,
  label,
  onSelectActivity,
  onSelectName,
  invalid,
  onTapCheckBox,
  onSearchInputChange,
}) => {
  const [dropDown, setDropDown] = useState(false);

  const handleToggle = () => {
    setDropDown(!dropDown);
  };
  const getSelectedTitles = data => {
    const selectedTitles = data
      .filter(item => item.isSelected)
      .map(
        (item, index) =>
          `${index + 1}. ${
            item.title.length > 30
              ? item.title.slice(0, 30) + '...'
              : item.title
          }`,
      );

    return selectedTitles.length > 0 ? selectedTitles.join('\n') : '---';
  };

  return (
    <View style={[styles.container]}>
      <PrimaryText
        paddingTop={8}
        paddingLeft={4}
        isBold
        isColor={
          invalid ? GlobalStyle.Colors.Error : GlobalStyle.Colors.DarkGrey
        }>
        {`${label}`}
      </PrimaryText>

      <TouchableOpacity style={styles.labelContainer} onPress={handleToggle}>
        <PrimaryText isSemiBold paddingLeft={8} paddingRight={12} isSizeMedium>
          {getSelectedTitles(data)}
        </PrimaryText>
        <AntDesign
          name={dropDown ? 'caretup' : 'caretdown'}
          size={16}
          color={GlobalStyle.Colors.Blue}
        />
      </TouchableOpacity>

      {dropDown && (
        <View style={styles.cardContainer}>
          <View style={styles.searchField}>
            <Ionicons
              name="search"
              size={20}
              color={GlobalStyle.Colors.Primary}
            />
            <TextInput
              placeholder="Search Here"
              placeholderTextColor={colors.black}
              style={styles.searchInput}
              onChangeText={e => onSearchInputChange(e)}
            />
          </View>

          <FlatList
            nestedScrollEnabled
            data={data}
            keyExtractor={item => `activities${item.id}`}
            renderItem={({item, index}) => {
              const isSelected = item.isSelected;

              return (
                <TouchableOpacity
                  style={styles.itemCard}
                  onPress={() => onTapCheckBox(item)}>
                  <View style={styles.subContainer}>
                    {isSelected && (
                      <Ionicons
                        name="checkmark"
                        size={16}
                        color={GlobalStyle.Colors.Teal}
                      />
                    )}
                  </View>
                  <PrimaryText
                    style={styles.itemText}
                    isColor={
                      isSelected
                        ? GlobalStyle.Colors.Teal
                        : GlobalStyle.Colors.Primary
                    }
                    isSizeExtraSmall>
                    {item.title}
                  </PrimaryText>
                </TouchableOpacity>
              );
            }}
            ListEmptyComponent={() => (
              <PrimaryText isCenter isSemiBold paddingVertical={20}>
                No Data Found...
              </PrimaryText>
            )}
          />
        </View>
      )}
    </View>
  );
};

export default PrimaryCheckBox;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 4,
    backgroundColor: colors.white,
    borderRadius: 4,
    marginTop: 12,
  },
  labelContainer: {
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: 8,
  },
  cardContainer: {
    borderWidth: 1.6,
    marginBottom: 12,
    maxHeight: 280,
    borderRadius: 8,
    paddingBottom: 20,
  },
  searchField: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    paddingVertical: 2,
    borderBottomWidth: 1.6,
  },
  searchInput: {
    paddingLeft: 16,
    flex: 1,
    color: colors.black,
  },
  itemCard: {
    paddingVertical: 8,
    marginHorizontal: 16,
    borderBottomWidth: 1,
    paddingLeft: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  subContainer: {
    height: 20,
    width: 20,
    borderWidth: 1,
    marginRight: 12,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemText: {
    marginRight: 16,
  },
});
