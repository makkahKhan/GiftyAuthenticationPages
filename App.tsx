import { NavigationContainer } from '@react-navigation/native'
import React from 'react'
import RootStack from './src/navigations/RootStack'
import RNBootSplash from 'react-native-bootsplash'
import { Provider } from 'react-redux'
import { persistor, store } from './src/redux/Store'
import { PersistGate } from 'redux-persist/integration/react'
const App = () => {
  return (
    <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <NavigationContainer
    onReady={() => {
    RNBootSplash.hide({fade : true});
  }}>
  <RootStack/>
  </NavigationContainer>
  </PersistGate>
    </Provider>

  )
}

export default App
