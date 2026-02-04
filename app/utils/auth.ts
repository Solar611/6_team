import AsyncStorage from '@react-native-async-storage/async-storage';
import { Router } from 'expo-router';

export async function logout(router: Router) {
  await AsyncStorage.removeItem('USER');
  router.replace('/signup');
}