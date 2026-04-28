import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const FlatCard = () => {
  return (
    <View>
      <Text style={styles.HeadingText}>Flat Cards</Text>
        <View style={styles.flatCardContainer}> 
            <View style={[styles.card, styles.cardOne]}>
                <Text>Red</Text>
            </View>
            <View style={[styles.card, styles.cardTwo]}>
                <Text>Blue</Text>
            </View>
            <View style={[styles.card, styles.cardThree]}>
                <Text>Green</Text>
            </View>
        </View>
    </View>
  ) 
}

export default FlatCard

const styles = StyleSheet.create({
    HeadingText: {
        fontSize: 24,
        fontWeight: 'bold',
        paddingHorizontal: 6,
    },
    flatCardContainer: {
        flex: 1,
        flexDirection: 'row',
        padding: 8,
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
    cardOne: {
        backgroundColor: 'red',
    },
    cardTwo: {
        backgroundColor: 'blue',
    },
    cardThree: {
        backgroundColor: 'green'
    }
})