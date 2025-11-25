import { View, Text, TextInput, TouchableOpacity, StyleSheet, Platform, ScrollView, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { KeyboardAvoidingView } from 'react-native';

interface registerUser {
    firstname: string,
    lastname: string,
    username: string,
    password: string,
    confirm_password: string
}

export default function Register() {
    const [showPass, setShowPass] = useState<boolean>(true)
    const [error, setError] = useState<string>('')
    const [registerInfo, setRegisterInfo] = useState<registerUser>({
        firstname: '',
        lastname: '',
        username: '',
        password: '',
        confirm_password: ''
    });

    const handleChange = (name: string, value: string) => {
        setRegisterInfo(prev => ({...prev, [name]: value}));
    }

    const handleConfirmPass = (pass: string, value: string) => {
        if (registerInfo.password !== value && registerInfo.password !== '') {
            setError("Password and Confirm Password should be the same");
            setRegisterInfo(prev => ({...prev, [pass]: value}));
            return
        }
    }

    return (
        <KeyboardAvoidingView
            style={styles.mainContainer}
            behavior={Platform.OS === "ios" ? "padding" : 'height'}
            keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 100}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <ScrollView
                
                    showsVerticalScrollIndicator={false}
                >
                    <View
                        style={styles.container}
                    >
                        <Text
                            style={styles.header}
                        >
                            Create Account
                        </Text>
                        <TextInput 
                            placeholder="Enter your first name"
                            value={registerInfo.firstname}
                            onChangeText={(value) => handleChange('firstname', value)}
                            style={styles.input}
                        />
                        <TextInput 
                            placeholder="Enter your last name"
                            value={registerInfo.lastname}
                            onChangeText={(value) => handleChange('lastname', value)}
                            style={styles.input}
                        />
                        <TextInput 
                            placeholder="Enter your username"
                            value={registerInfo.username}
                            onChangeText={(value) => handleChange('username', value)}
                            style={styles.input}
                        />
                        <TextInput 
                            placeholder="Enter your password"
                            value={registerInfo.password}
                            onChangeText={(value) => handleChange('password', value)}
                            style={styles.input}
                            secureTextEntry={showPass}
                        />
                        <TextInput 
                            placeholder="Enter your confirm password"
                            value={registerInfo.confirm_password}
                            onChangeText={(value) => handleConfirmPass('confirm_password', value)}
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
                                href={'/login'}
                                style={styles.link}
                            >
                                Already have an account?
                            </Link>
                        </View>

                        <View>
                            <Text style={styles.error}>{error}</Text>
                        </View>

                        <TouchableOpacity
                            style={styles.loginBtn}
                        >
                            <Text style={styles.loginText}>Register Account</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    mainContainer: {
        backgroundColor: 'white',
        flex: 1
    },
    container: {
        gap: 18,
        flex: 1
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
    },
    error: {
        textAlign: 'center',
        fontSize: 14,
        color: 'red'
    }
})