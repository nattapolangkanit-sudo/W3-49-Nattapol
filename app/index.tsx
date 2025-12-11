import { View, Text, Button, StyleSheet } from "react-native";

export default function App(){
    return(
        <View style={styles.container}>
            <Text>หน้าแรก </Text>
            <Button title="ไปหน้า 2" onPress={()}/>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1, 
        backgroundColor:"lightsalmon",
        justifyContent: "center",
        alignItems: "center"
    },
    mainTitle:{
        fontSize:20,
        fontWeight:"700"
    }
})