import React from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'

export default function FancyCards() {
  return (
    <View>
      <Text style={styles.headingText}>Trending Places</Text>
        <View style={[styles.card, styles.Elevated]}></View>
        <Image
        //source={require('./assets/images/image1.jpg')}
        source={require('../assets/images/image1.jpg')} 
        style={styles.cardImages}
        /> 
        <View style={[styles.cardBody]}>
          <Text style={styles.cardTitle}>Rajasthan City</Text>
          <Text style={styles.cardlabel}>A Good sunset spot</Text>
          <Text style={styles.cardDescription}>Rajasthan, India</Text>
        </View>
    </View>
  )
}

const styles = StyleSheet.create({
  headingText: {
    fontSize: 24,
    fontWeight: 'bold',
    paddingHorizontal: 6,
  }, 
  card: {

  },
  Elevated: {

  },
cardImages: {   
    height: 100,
    width: 100,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,

},
cardBody: {

},
cardTitle: {},
cardlabel: {},
cardDescription: {},

})