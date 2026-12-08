import React from 'react'
import { SafeAreaView, Text, StyleSheet, FlatList, View } from 'react-native'
import { RouteType } from '../routes/RouteType'
import { regions } from '../../store/regions'
import RegionCard from '../../components/regions/regionCard'

type Props = RouteType<'index'>

const Regions: React.FC<Props> = ({ navigation, route }) => {
    
    return (
        <View style={styles.container}>
        <FlatList
        data={regions}
        renderItem={({item})=><RegionCard region={item}/>}
        />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal:10
    },
})

export default Regions
