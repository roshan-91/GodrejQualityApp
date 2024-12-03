import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import useDraftChecklist from './useAuditDraftChecklist'
import SafeView from '../../../../components/UI/SafeView'
import Header from '../../../../components/UI/Header'
import PrimaryText from '../../../../components/UI/PrimaryText'
import { colors } from '../../../../utils/theme'

const AuditDraftCheckList = () => {

    const [checklist] = useDraftChecklist()


    let mainContent = (
      <>
      <PrimaryText isSemiBold >Please note that these are draft checklists only. To proceed, you will need to upload them using a high-speed internet connection for optimal performance.</PrimaryText>
      
        <View>
          <FlatList data={checklist} renderItem={({item, index})=>{
            return(
              <View style={styles.card}>
                <View style={{flexDirection:'row', justifyContent:'space-between'}}>
                  <PrimaryText isSemiBold>{item.GroupName}</PrimaryText>
                  
                  <PrimaryText isSemiBold>{item.Answer}</PrimaryText>
                  
                </View>
                <PrimaryText>{item.ItemId}</PrimaryText>
                
                <PrimaryText>{item.ItemName}</PrimaryText>
              </View>
            )
          }}/>
        </View>
      </>
    )
  return (
    <SafeView style={styles.root}>
      <Header title={"Draft Audit Checklist"}/>

      {false ? (
          <View style={styles.loader}>
            <ActivityIndicator size={80} color={colors.pri} />
          </View>
        ) : (
          <View style={styles.container}>{mainContent}</View>
        )}
    </SafeView>
  )
}

export default AuditDraftCheckList

const styles = StyleSheet.create({
root:{
  flex:1 , 

},
container:{
  padding:16

},
card:{
  borderWidth:1,
  borderColor:colors.pri,
  marginTop:12,
  padding:12,
  borderRadius:8,
  backgroundColor:colors.white
}
})