import React from 'react'
import { SafeAreaView, Text, StyleSheet, FlatList } from 'react-native'
import { RouteType } from '../routes/RouteType'
import { pokedexList } from '../../store/pokedexList'
import PokedexItem from '../../components/pokedex/pokedexItem'

type Props = RouteType<'index'>

const Pokedex: React.FC<Props> = ({ navigation, route }) => {
    return (
        <SafeAreaView style={styles.container}>
            
            <FlatList
            data={pokedexList}
            renderItem={({item})=><PokedexItem pokemon={item}/>}
            />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
})

export default Pokedex
