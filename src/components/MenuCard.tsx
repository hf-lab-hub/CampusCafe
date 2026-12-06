
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity
} from 'react-native';

interface MenuCardProps {
  name: string;
  price: number;
  details?: string;
  onPress: () => void;
}

export default function MenuCard({
  name,
  price,
  details,
  onPress
}: MenuCardProps) {

  return (
    <TouchableOpacity onPress={onPress}>

      <View style={styles.card}>

        <Text style={styles.name}>{name}</Text>

        <Text style={styles.price}>Rs. {price}</Text>

        <Text style={styles.details}>
          {details || "No details yet"}
        </Text>

      </View>

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({

  card: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 15,
    margin: 8,
    borderRadius: 8,
    backgroundColor: 'white'
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold'
  },

  price: {
    fontSize: 16,
    color: 'green',
    marginTop: 5
  },

  details: {
    fontSize: 14,
    color: 'gray',
    marginTop: 5
  }

});
