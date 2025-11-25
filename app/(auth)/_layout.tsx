import { Stack } from 'expo-router';
import { View, Image, StyleSheet } from 'react-native';

export default function AuthLayout() {
    return (
        <View
            style={styles.safeContainer}
        >
            <Image 
                source={{
                    uri: 'https://imgs.search.brave.com/tkeN1TyzQTtTyrJc3ohYUrhQXFArqlRIrV8Fg3XU7bE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wbHVz/LnVuc3BsYXNoLmNv/bS9wcmVtaXVtX3Bo/b3RvLTE2ODE0ODc4/NzAyMzgtNGEyZGZk/ZGM2YmNiP2ZtPWpw/ZyZxPTYwJnc9MzAw/MCZpeGxpYj1yYi00/LjEuMCZpeGlkPU0z/d3hNakEzZkRCOE1I/eHpaV0Z5WTJoOE1Y/eDhkRzhsTWpCa2J5/VXlNR3hwYzNSOFpX/NThNSHg4TUh4OGZE/QT0'
                }}
                style={styles.image}
                resizeMode="cover"
            />
            <View
                style={styles.container}
            >
                <Stack
                    screenOptions={{
                        headerShown: false
                    }}
                >
                    <Stack.Screen name='login' />
                    <Stack.Screen name='register' />
                </Stack>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    safeContainer:  {
        height: '100%'
    },
    image: {
        width: '100%',
        height: '50%'
    },
    container: {
        flex: 1,
        gap: 18,
        elevation: 1,
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        marginTop: -250,
        backgroundColor: 'white',
        overflow: 'hidden'
    },
})