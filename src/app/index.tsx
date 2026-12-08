
import React, { useState } from 'react';

import {
  View,
  Text,
  FlatList,
  Button,
  StyleSheet
} from 'react-native';

import MenuCard from '../components/MenuCard';

export default function Index() {

  const menuItems = [

    {
      id: '1',
      name: 'Burger',
      price: 150,
      details: 'Chicken Burger'
    },
    {
      id: '2',
      name: 'Pizza',
      price: 250,
      details: 'Cheese Pizza'
    },
    {
      id: '3',
      name: 'Sandwich',
      price: 100,
      details: 'Chicken Sandwich'
    },
    {
      id: '4',
      name: 'Fries',
      price: 80,
      details: 'French Fries'
    },
    {
      id: '5',
      name: 'Cold Drink',
      price: 40,
      details: 'Chilled Drink'
    }
  ];

  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  function handleAddItem(item: typeof menuItems[number]) {
    setCount(count + 1);
    setTotal(total + item.price);
  }

  function handleClear() {
    setCount(0);
    setTotal(0);
  }

  return (

    <View style={styles.container}>

      <Text style={styles.heading}>
        Campus Cafe
      </Text>

      <Text style={styles.subtitle}>
        {menuItems.length} items on the menu
      </Text>

      {menuItems.length === 0 ? (

        <Text>No items found</Text>

      ) : (

        <FlatList
          data={menuItems}
          keyExtractor={(item) => item.id}

          renderItem={({ item }) => (

            <MenuCard
              name={item.name}
              price={item.price}
              details={item.details}
              onPress={() => handleAddItem(item)}
            />

          )}
        />

      )}

      <View style={styles.order}>

        <Text style={styles.orderText}>
          Items: {count}
        </Text>

        <Text style={styles.orderText}>
          Total: Rs. {total}
        </Text>

        <Button
          title="Clear Order"
          onPress={handleClear}
        />

      </View>

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 50
  },

  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10
  },

  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10
  },

  order: {
    padding: 15,
    backgroundColor: 'white'
  },

  orderText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8
  }

});
