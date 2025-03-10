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
import {colors, commonStyles, fullHeight} from '../../../../utils/theme';
import ImageZoomModel from '../../../../components/UI/Modals/ImageZoomModal';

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
    hanldeGallery,
    imgZoomModal,
    setImgZoomModel,
    handleZoomImage,
    modalData,
  ] = useDraftChecklist();

  let mainContent = (
    <View>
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
        <View style={{height: fullHeight - 200}}>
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
                      <View style={styles.imgCard}>
                        <TouchableOpacity
                          onPress={() => handleZoomImage(item.ImagePath1)}>
                          <Image
                            source={{uri: item.ImagePath1}}
                            style={styles.img}
                          />
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.delcard}
                          onPress={() => handleDelImg(item, 'ImagePath1')}>
                          <Image
                            source={require('../../../../assets/Icons/delicon.png')}
                            style={styles.delimg}
                          />
                        </TouchableOpacity>
                      </View>
                    )}

                    {item.ImagePath2 && (
                      <View style={styles.imgCard}>
                        <TouchableOpacity
                          onPress={() => handleZoomImage(item.ImagePath2)}>
                          <Image
                            source={{uri: item.ImagePath2}}
                            style={styles.img}
                          />
                        </TouchableOpacity>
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
                      <View style={styles.imgCard}>
                        <TouchableOpacity
                          onPress={() => handleZoomImage(item.ImagePath3)}>
                          <Image
                            source={{uri: item.ImagePath3}}
                            style={styles.img}
                          />
                        </TouchableOpacity>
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
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',

                      marginVertical: 8,
                    }}>
                    <TouchableOpacity
                      onPress={() => handleDeleteCheckList(item)}
                      style={[styles.delBtn, commonStyles.shadowElevation_5]}>
                      <PrimaryText isWhite isSemiBold size_12>
                        Delete
                      </PrimaryText>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => hanldeGallery(item)}>
                      <Image
                        source={require('../../../../assets/images/galadd.png')}
                        style={styles.imggal}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              );
            }}
          />
        </View>
      )}
    </View>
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
      <ImageZoomModel
        isVisible={imgZoomModal}
        setIsVisible={() => setImgZoomModel(false)}
        itemData={modalData}
      />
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
    borderRadius: 4,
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
  imgCard: {
    borderWidth: 1,
    borderColor: colors.pri,
    borderRadius: 4,
  },
  imggal: {
    height: 28,
    width: 28,
    objectFit: 'contain',
  },
});
