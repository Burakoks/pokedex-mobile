import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { RouteType } from '../routes/RouteType'
import Input from '../../components/ui/input'
import AppColors from '../../theme/colors'
import Button from '../../components/ui/button'
import AppRoutes from '../../utils/routes'

type Props = RouteType<'register'>

const Register: React.FC<Props> = ({ navigation, route }) => {
    return (
        <View style={styles.container}>
        <View style={{marginVertical:20}}>
                <Text style={styles.title}>Lütfen bilgilerinizi giriniz</Text>
            <Text style={styles.description}>Hadi Başlayalım !</Text>
        </View>
        <View style={{flex:5}}>
                <Input placeholder="E-mail"/>
            <Input placeholder="Şifre"/>
            <Input placeholder="Ad Soyad"/>
        </View>
<View style={{flex:1}}>
    <Button onPress={()=>navigation.navigate(AppRoutes.TABMENU)} title='Kayıt Ol' status='Filled'/>
</View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor:AppColors.White,
        paddingHorizontal:10
    },
    title:{fontSize:26,textAlign:"center",marginVertical:10},
    description:{fontSize:26,textAlign:"center",fontWeight:"bold"}
})

export default Register
