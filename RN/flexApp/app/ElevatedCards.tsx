import React from 'react'
import { ScrollView, StyleSheet, Text, View } from 'react-native'

export default function ElevatedCards() {
  return (
    <View>
      <Text style={styles.HeadingText}>Elevated Cards</Text>
      <ScrollView horizontal={true} style={styles.container}>
        <View style={[styles.card, styles.ElevatedCard]}>
            <Text>Tap</Text>
        </View>
         <View style={[styles.card, styles.ElevatedCard]}>
            <Text>me</Text>
        </View>
         <View style={[styles.card, styles.ElevatedCard]}>
            <Text>to</Text>
        </View>
         <View style={[styles.card, styles.ElevatedCard]}>
            <Text>scroll</Text>
        </View>
         <View style={[styles.card, styles.ElevatedCard]}>
            <Text>more</Text>
         </View>
         <View style={[styles.card, styles.ElevatedCard]}>
            <Text>....</Text>
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
    HeadingText: {
        fontSize: 24,
        fontWeight: 'bold',
        paddingHorizontal: 6,
    },
    container: {

    },
    card: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: 100,
        height: 100,  
        borderRadius: 5,
        margin: 8,  
    },
    ElevatedCard: {
        backgroundColor: 'white',
        elevation: 10,
        shadowOffset: { width: 5, height: 5 },
        shadowColor: 'black',
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
})