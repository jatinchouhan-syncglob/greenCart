import {
  View,
  Text,
  FlatList,
  Image,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { getProducts } from '../services/api';
import { styles } from './styles';

const ProductScreen = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      const data = await getProducts();
      setProducts(data.products);
    } catch (error) {
      console.error('error fetching products', error);
    } finally {
      setRefreshing(false);
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      console.log('data___is__', data);
      setProducts(data.products);
    } catch (error) {
      console.error('error fetching products', error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="black" />
      </View>
    );
  }

  const filteredProducts = products?.filter(item => {
    return item.title.toLowerCase().includes(searchText.toLowerCase());
  });

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="search here"
        style={styles.searchInputStyle}
        value={searchText}
        onChangeText={setSearchText}
      />
      <FlatList
        data={filteredProducts}
        keyExtractor={item => item?.id?.toString()}
        renderItem={({ item }: any) => (
          <View style={styles.productContainer}>
            <Image
              source={{ uri: item.thumbnail }}
              style={styles.productImageStyle}
              resizeMode="contain"
            />
            <Text style={styles.titleStyle}>{item.title ?? '-'}</Text>
          </View>
        )}
        refreshing={refreshing}
        onRefresh={onRefresh}
      />
    </View>
  );
};

export { ProductScreen };
