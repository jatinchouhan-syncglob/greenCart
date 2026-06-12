import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    padding: 10,
    flex: 1,
  },
  titleStyle: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 5,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  indicatorStyle: {
    color: 'black',
  },
  productImageStyle: {
    width: 150,
    height: 150,
    alignSelf: 'center',
  },
  productContainer: {
    backgroundColor: '#f0f0f0',
    padding: 10,
    marginVertical: 5,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  searchInputStyle: {
    borderWidth: 1,
    borderColor: 'black',
    margin: 5,
    padding: 5,
    borderRadius: 5,
    height: 40,
  },
});
