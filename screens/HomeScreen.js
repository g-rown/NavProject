import { View, Text, Button, Image, ScrollView, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
    return (
        <View style={styles.container}>

            <Text style={styles.title}>Welcome to Home Page!</Text>

            <Image
                source={ require('../assets/images/banner.jpg') }
                style={styles.banner}
            />

            <ScrollView contentContainerStyle={styles.scroll}>
                
                <Text style={styles.title2}>Enjoy these animals!</Text>

                <Image
                source={ require('../assets/images/cat.jpg') }
                style={styles.image}
                />
                <Image
                source={ require('../assets/images/dog.jpg') }
                style={styles.image}
                />
                <Image
                source={ require('../assets/images/bird.jpg') }
                style={styles.image}
                />
                <Image
                source={ require('../assets/images/tiger.jpg') }
                style={styles.image}
                />
                <Image
                source={ require('../assets/images/lion.jpg') }
                style={styles.image}
                />
            </ScrollView>

            <Button 
                title="Go Back to Login" 
                onPress={() => navigation.goBack()} 
            />
        </View>
  );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        padding: 10,
    },

    scroll: { 
        flexGrow: 1, 
        alignItems: 'center', 
        justifyContent: 'center' 
    },

    title: { 
        fontSize: 22, 
        marginVertical: 20, 
        fontWeight: 'bold' ,
        textAlign: 'center'},

    title2: {
        fontSize: 18, 
        marginVertical: 15, 
        fontWeight: 'bold' ,
        textAlign: 'center'
    },

    image: { 
        width: 250, 
        height: 150, 
        marginBottom: 15, 
        borderRadius: 10 
    },

    banner: { 
        width: '100%',
        height: 150 
    },


});
