import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native'
import React, {useEffect, useState} from 'react'
import PrimaryText from './PrimaryText'
import LinearGradient from 'react-native-linear-gradient'
import {colors, commonStyles} from '../../utils/theme'

const SwipeButton = ({onToggle, showDraftRefresh, toggleState}) => {
  const [activeButton, setActiveButton] = useState('Pending')
  useEffect(() => {
    if (activeButton == 'Pending') {
      onToggle(false)
    } else {
      onToggle(true)
    }
  }, [activeButton])

  return (
    <View style={[commonStyles.shadowElevation_5]}>
      <LinearGradient
        colors={['#aabed1', '#cdd7e3', '#f6f8fa']}
        style={styles.root}>
        <TouchableOpacity
          style={[styles.btn, activeButton === 'Pending' && styles.activeBtn]}
          onPress={() => setActiveButton('Pending')}>
          <PrimaryText
            isCenter
            style={activeButton === 'Pending' && styles.activeText}>
            Daily Tasks
          </PrimaryText>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, activeButton === 'Draft' && styles.activeBtn]}
          onPress={() => setActiveButton('Draft')}>
          <PrimaryText
            isSemiBold
            isCenter
            style={activeButton === 'Draft' && styles.activeText}>
            Draft Items
          </PrimaryText>
          {!showDraftRefresh && (
            <Image
              source={require('../../assets/images/pend.png')}
              style={{
                objectFit: 'contain',
                height: 20,
                width: 20,
                position: 'absolute',
                right: 8,
              }}
            />
          )}
        </TouchableOpacity>
      </LinearGradient>
    </View>
  )
}

export default SwipeButton

const styles = StyleSheet.create({
  root: {
    flex: 1,
    borderRadius: 12,
    padding: 4,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notification: {
    backgroundColor: colors.cadmiumRed,
    borderRadius: 8,
    height: 12,
    width: 12,
    position: 'absolute',
    right: 4,
  },
  btn: {
    borderRadius: 10,
    flex: 1,
    margin: 4,
    padding: 4,
  },
  activeBtn: {
    backgroundColor: colors.white,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 4,
  },
  activeText: {
    fontWeight: 'bold',
  },
})
