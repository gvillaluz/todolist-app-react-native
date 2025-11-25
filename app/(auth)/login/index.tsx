import { useState } from "react";
import { StyleSheet, TextInput, View, Text, TouchableOpacity, Image } from "react-native";
import { Link, useRouter } from "expo-router";
import { Ionicons } from '@expo/vector-icons';

interface loginUser {
    username: string,
    password: string
}

export default function Login() {
    const router = useRouter()
    const [showPass, setShowPass] = useState<boolean>(true);
    const [loginInfo, setLoginInfo] = useState<loginUser>({
        username: '',
        password: ''
    })

    const handleChange = (name: string, value: string) => {
        setLoginInfo(prev => ({...prev, [name]: value}));
    }

    return (
        <View
            style={styles.container}
        >
            <Text
                style={styles.header}
            >
                Login to your Account
            </Text>
            <TextInput 
                placeholder="Enter your username"
                value={loginInfo.username}
                onChangeText={(value) => handleChange('username', value)}
                style={styles.input}
            />
            <TextInput 
                placeholder="Enter your password"
                value={loginInfo.password}
                onChangeText={(value) => handleChange('password', value)}
                style={styles.input}
                secureTextEntry={showPass}
            />

            <View
                style={styles.actionContainer}
            >
                <View
                    style={styles.checkboxContainer}
                >
                    <TouchableOpacity onPress={() => setShowPass(!showPass)}>
                        {!showPass ? <Ionicons name="checkbox" size={24} /> : <Ionicons name="checkbox-outline" size={24} />}
                    </TouchableOpacity>
                    <Text>Show password</Text>
                </View>

                <Link
                    href={'/register'}
                    style={styles.link}
                >
                    No Account?
                </Link>
            </View>

            <TouchableOpacity
                style={styles.loginBtn}
            >
                <Text style={styles.loginText}>Login</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        gap: 18,
        backgroundColor: 'white',
        height: '100%'
    },
    header: {
        fontSize: 29,
        marginBottom: 15,
        fontWeight: 800,
        marginTop: 40,
        marginHorizontal: 25
    },
    input: {
        borderColor: 'gray',
        borderWidth: 1,
        borderRadius: 5,
        padding: 10,
        height: 60,
        marginHorizontal: 25,
    },
    actionContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginHorizontal: 25,
    },
    checkboxContainer: {
        flexDirection: 'row',
        gap: 3,
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    link: {
        color: 'blue'
    },
    loginBtn: {
        marginTop: 'auto',
        marginBottom: 30,
        width: 'auto',
        backgroundColor: '#1976d2',
        padding: 17,
        textAlign: 'center',
        elevation: 1,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 25,
    },
    loginText: {
        fontSize: 18,
        fontWeight: 500,
        color: 'white'
    }
})