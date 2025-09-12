// App.tsx
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AuthStack from './src/navigation/AuthStack';
import AppNavigator from './src/navigation/AppNavigator';
import { authStateListener } from './src/services/authService';
import { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { PaperProvider } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const App = () => {
  const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigationRef = React.useRef(null);

  useEffect(() => {
    const unsubscribe = authStateListener((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) return null; // or splash

  return (
    <PaperProvider
      settings={{
        // eslint-disable-next-line react/no-unstable-nested-components
        icon: (props) => 
            <MaterialCommunityIcons {...props} />,
      }}
    >
    <NavigationContainer
      ref={navigationRef} onReady={() => console.log('Nav Ready')}>
      {user ? <AppNavigator /> : <AuthStack />}
    </NavigationContainer>
    </PaperProvider>
  );
};

      export default App;
