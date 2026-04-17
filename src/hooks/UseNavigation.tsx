import { RootStackParamList } from '../types/navigation';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native'

type AppNavigationProp = NativeStackNavigationProp<RootStackParamList>;


export function UseAppNavigation() {
 const navigation = useNavigation<AppNavigationProp>();
 return navigation;
  
}


