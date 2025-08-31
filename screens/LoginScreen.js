import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function LoginScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Login</Text>

            <TextInput style={styles.input} placeholder="Enter your name" />
            <TextInput
                style={styles.input}
                placeholder="Enter your password"
                secureTextEntry
            />

            <Button
                title="Login"
                onPress={() => navigation.navigate('Home')}
            />
        </View>
  );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center', 
        padding: 20 
    },

    title: { 
        fontSize: 20, 
        marginBottom: 20 
    },

    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        width: '100%',
        padding: 10,
        marginBottom: 10,
        borderRadius: 5,
    },
});
