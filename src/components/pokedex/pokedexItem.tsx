import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, Image } from 'react-native';
import { PokedexListItemProps } from '../../models/ui/pokdexItemProps';
import AppColors from '../../theme/colors';
import { pokemonImages } from '../../store/mappingImages';

const PokedexItem: React.FC<PokedexListItemProps> = ({ pokemon }) => {
  const image = pokemonImages[pokemon.id];
  return (
    <TouchableOpacity activeOpacity={0.9} style={styles.container}>
      <View style={styles.infoContainer}>
        <Text style={styles.number}> Nº001 </Text>
        <Text style={styles.name}> {pokemon.name} </Text>
        <View style={styles.types}>
          {pokemon?.types?.map((item, index) => (
            <View key={index} style={styles.type}>
              <Image
                source={require('../../assets/icons/frame1.png')}
                style={styles.typeIcon}
              />
              <Text style={styles.typeName}>{item}</Text>
            </View>
          ))}
        </View>
      </View>
      <View style={styles.imageContainer}>
        <View style={styles.box}>
          <Image source={image} style={styles.pokemon} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: AppColors.LightGreen,
    padding: 10,
    margin: 10,
    borderRadius: 10,
  },
  infoContainer: {
    flex: 2,
    justifyContent: 'center',
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    backgroundColor: AppColors.Grama,
    width: 100,
    height: 100,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  name: {
    fontSize: 21,
    fontWeight: '700',
  },
  typeName: { fontSize: 16, fontWeight: '700' },
  number: {
    fontSize: 14,
    fontWeight: '500',
  },
  pokemon: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },
  typeIcon: { width: 30, height: 30, marginRight: 8 },
  type: {
    flexDirection: 'row',
    backgroundColor: AppColors.Grama,
    padding: 5,
    paddingHorizontal: 10,
    margin: 5,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  types: {
    flexDirection: 'row',
    marginTop: 10,
  },
});

export default PokedexItem;
