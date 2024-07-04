import { FlatList, StyleSheet, View } from 'react-native';
import React from 'react';
import PrimaryText from '../../components/UI/PrimaryText';

const Dashboard = () => {
  const outerData = [1, 2, 3]; // Example outer data
  const innerData = [1, 2, 3,4,4,4,4,6]; // Example inner data

  return (
    <View style={styles.container}>
      <FlatList
        data={outerData}
        keyExtractor={(item, index) => `outer-${index}`}
        renderItem={({ item, index }) => (
          <View style={styles.outerItem}>
            <PrimaryText>Outer Item {item}</PrimaryText>
            <FlatList
            numColumns={3}
              data={innerData}
              keyExtractor={(item, index) => `inner-${index}`}
              renderItem={({ item, index }) => (
                <View style={styles.innerItem}>
                  <PrimaryText>Inner Item {item}</PrimaryText>
                </View>
              )}
            />
          </View>
        )}
      />
    </View>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  outerItem: {
    backgroundColor: '#aaa',
    padding: 10,
    marginVertical: 8,
    borderRadius: 8,
  },
  innerItem: {
    backgroundColor: '#ccc',
    padding: 8,
    marginVertical: 4,
    borderRadius: 4,
    margin:3
  },
});
