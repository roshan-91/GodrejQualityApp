import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import useDraftChecklist from './useAuditDraftChecklist'

const AuditDraftCheckList = () => {

    const [] = useDraftChecklist()
  return (
    <View>
      <Text>DraftCheckList</Text>
    </View>
  )
}

export default AuditDraftCheckList

const styles = StyleSheet.create({})