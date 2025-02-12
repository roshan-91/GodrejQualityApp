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
  const [
    checklist,
    isLoading,
    handleUpload,
    btnIsLoading,
    handleDelImg,
    handleItemUpload,
    handleDeleteCheckList,
    handleShareZip,
  ] = useDraftChecklist();

  console.log(checklist);

  let mainContent = (
    <>
      <PrimaryText isSemiBold>
        You will need to upload them using a high-speed internet connection for
        optimal performance.
      </PrimaryText>
      <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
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
        <TouchableOpacity
          onPress={handleShareZip}
          style={{alignSelf: 'center'}}>
          <PrimaryText isColor={colors.pri} isSemiBold>
            share zip
          </PrimaryText>
        </TouchableOpacity>
      </View>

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
                    <View style={{flexDirection: 'row'}}>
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
                      <TouchableOpacity onPress={() => handleItemUpload(item)}>
                        <Image
                          source={require('../../../../assets/images/uplo.png')}
                          style={styles.imgup}
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                  <PrimaryText>{item.ItemId}</PrimaryText>
                  <PrimaryText>{item.ItemName}</PrimaryText>
                  <View style={styles.imgContainer}>
                    {item.ImagePath1 && (
                      <Image
                        source={{uri: item.ImagePath1}}
                        style={styles.img}
                      />
                    )}

                    {item.ImagePath2 && (
                      <View>
                        <Image
                          source={{uri: item.ImagePath2}}
                          style={styles.img}
                        />
                        <TouchableOpacity
                          style={styles.delcard}
                          onPress={() => handleDelImg(item, 'ImagePath2')}>
                          <Image
                            source={require('../../../../assets/Icons/delicon.png')}
                            style={styles.delimg}
                          />
                        </TouchableOpacity>
                      </View>
                    )}

                    {item.ImagePath3 && (
                      <View>
                        <Image
                          source={{uri: item.ImagePath3}}
                          style={styles.img}
                        />
                        <TouchableOpacity
                          style={styles.delcard}
                          onPress={() => handleDelImg(item, 'ImagePath3')}>
                          <Image
                            source={require('../../../../assets/Icons/delicon.png')}
                            style={styles.delimg}
                          />
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>

                  <TouchableOpacity
                    onPress={() => handleDeleteCheckList(item)}
                    style={[styles.delBtn, commonStyles.shadowElevation_5]}>
                    <PrimaryText isWhite isSemiBold size_12>
                      Delete
                    </PrimaryText>
                  </TouchableOpacity>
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
  innerCard: {
    padding: 4,
    borderRadius: 4,
    height: 20,
    alignSelf: 'center',
    marginRight: 8,
  },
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
  img: {
    height: 80,
    width: 80,
    borderRadius: 8,
    objectFit: 'cover',
  },
  imgContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 12,
  },
  imgup: {
    height: 32,
    width: 32,
  },
  delimg: {
    height: 22,
    width: 22,
  },
  delcard: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
  delBtn: {
    width: 60,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 8,
    backgroundColor: colors.pri,
    padding: 4,
  },
});
