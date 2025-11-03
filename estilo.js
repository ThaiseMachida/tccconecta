import { StyleSheet } from "react-native";

export default StyleSheet.create({
    container:{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#696969"
    },
    inputContainer: {
        width: '80%'
    },
    input:{
        backgroundColor: '#8B0000',
        padding: 10,
        borderRadius: 20,
        margin: 5

    },

    buttonContainer: {
        width: '60%',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 40
    },
    button: {
        backgroundColor: '#800000',
        width: '100%',
        padding: 15,
        borderRadius: 20,
        alignItems: "center",
        margin: 10
    },
    buttonText:{
        color: 'white',
        fontWeight: '700',
        fontSize: 15
    },
    buttonOutline: {
        backgroundColor: 'white',
        borderColor: '#000000',
        borderWidth: 2
    },
    buttonOutlineText: {
        color: '#1A547F'
    },
    text: {
        color: '#E5BABB',
        fontSize: 20

    },
    button2: {
        backgroundColor: '#E5BABB',
        width: '100%',
        padding: 15,
        borderRadius: 20,
        alignItems: "center",
        margin: 10
    },
    buttonText2:{
        color: 'white',
        fontWeight: '700',
        fontSize: 15
    },
    buttonOutline2: {
        backgroundColor: 'white',
        borderColor: '#1A547F',
        borderWidth: 2
    },
    buttonOutlineText2: {
        color: '#E5BABB'
    },

   
    item: {
        backgroundColor: 'white',
        borderColor: '#0782F9',
        borderWidth: 2,
        borderRadius: 15, 
        padding: 20,
        marginVertical: 10       
    },
    titulo: {
        fontSize: 18,
        color: '#0782F9',
        fontWeight: '500'
    },
    imagem: {
        width: 150,
        height: 150,
        borderRadius: 150/2
    },
    imagemView: {
        alignContent: 'center',
        alignItems: 'center',
        marginBottom: 40
    }


});