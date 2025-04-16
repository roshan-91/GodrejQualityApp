import {useState, useEffect} from 'react';
import {Pressable, Text, StyleSheet, View, Image} from 'react-native';
import GlobalStyle, {
  neoFontFamily,
  size,
} from './../../constants/GlobalStyle.js';
import * as SqliteHelper from './../../utils/localStorage/sqlite.utils';
import PrimaryText from './PrimaryText.js';
import {colors, commonStyles} from '../../utils/theme.js';

export default function MenuItem({
  menuData,
  onPressHandler,
  navigation,
  temp,
  isDataLoading,
}) {
  const [pendingCount, setPendingCount] = useState('');
  const [render, setRender] = useState(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      getListCount(temp);
    });
    getListCount(temp);

    return unsubscribe;
  }, [navigation, menuData?.FunctionName, temp]);

  function getListCount() {
    if (menuData.FunctionName != undefined) {
      SqliteHelper.GetListCount(menuData.FunctionName).then(counts => {
        if (counts == undefined || counts == false) {
          return;
        }

        setPendingCount(counts);
      });
    }
  }

  const handlePress = () => {
    setRender(prev => !prev);

    onPressHandler();
  };
  let bgColor = colors.transparent;

  const moduleColors = {
    wir: '#DBF3FE', // Light blue
    audit: '#EAE5FC', // Light purple
    nc: '#FFECE5', // Light peach
    qhour: '#FCE9F9', // Light pink
    snag: '#FFF6DB', // Light yellow
    pm: '#FFDEAD', // Navajo White
    ch: '#b1fcb1', // Pale Green
    oh: '#AFEEEE', // Pale Turquoise
    cc: '#FFD700', // Gold
    pd: '#FFA07A', // Light Salmon
    rh: '#E6E6FA', // Lavender
    zceo: '#D8BFD8', // Thistle
    geo: '#FFC0CB', // Pink
    playBook: '#b1fcb1',
    new: '#DBF3FE', // Light blue
    draft: '#EAE5FC', // Light purple
    pending: '#FFECE5', // Light peach
    reject: '#FCE9F9', // Light pink
    upload: '#FFF6DB', // Light yellow
    download: '#FFDEAD',
    old: '#b1fcb1',
  };

  bgColor = moduleColors[menuData?.Module] || '#DBF3FE';

  return (
    <Pressable
      style={[styles.container, commonStyles.shadowElevation_2]}
      android_ripple={{color: GlobalStyle.Colors.Accent}}
      onPress={() => handlePress()}>
      <View style={{flexDirection: 'row'}}>
        {menuData.Icon && (
          <View style={[styles.imgContainer, {backgroundColor: bgColor}]}>
            <Image source={menuData.Icon} style={[styles.img]} />
          </View>
        )}

        <View style={styles.textContainer}>
          <PrimaryText style={styles.text}>{menuData?.Title}</PrimaryText>
        </View>
      </View>
      {pendingCount && (
        <View style={styles.bubbleContainer}>
          <Text style={styles.bubbleText}>{pendingCount + ''}</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: 'white',
    color: GlobalStyle.Colors.Accent,
    marginTop: 12,

    borderRadius: 8,
    marginHorizontal: 20,
    flexDirection: 'row',
    backgroundColor: colors.white,
    justifyContent: 'space-between',
  },
  bubbleContainer: {
    backgroundColor: colors.cadmiumRed,
    padding: 5,
    paddingHorizontal: 20,
    borderRadius: 50,
    justifyContent: 'center',
  },
  bubbleText: {
    textAlign: 'right',
    fontSize: 16,
    fontFamily: 'open-sans-bold',
    color: GlobalStyle.Colors.Secondary,
  },
  text: {
    textAlign: 'left',
    flex: 1,
    width: '100%',
    fontSize: size.md,
    fontFamily: neoFontFamily.semibold,
    padding: 4,
    color: colors.black,
  },
  img: {
    height: 14,
    width: 14,
  },
  imgContainer: {
    justifyContent: 'center',
    backgroundColor: '#0AAFFF26',
    height: 30,
    width: 30,
    alignItems: 'center',
    borderRadius: 4,
    marginRight: 8,
  },
  textContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 28,
  },
});
