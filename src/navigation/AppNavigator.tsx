import React, { useState } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import AddExpenseScreen from "../screens/AddExpenseScreen";
import { logOut } from "../services/authService";
import { Menu, IconButton } from "react-native-paper";

export type RootStackParamList = {
    Home: undefined;
    AddExpense: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const HeaderMenu = () => {
    const [visible, setVisible] = useState(false);

    const openMenu = () => setVisible(true);
    const closeMenu = () => setVisible(false);

    const handleLogout = async () => {
        closeMenu();
        await logOut(); // Sign out from Firebase
    };

    return (
        <Menu
            visible={visible}
            onDismiss={closeMenu}
            anchor={
                <IconButton
                    icon="dots-vertical"
                    size={24}
                    onPress={openMenu}
                />
            }
        >
            <Menu.Item onPress={handleLogout} title="Logout" />
        </Menu>
    );
};

const headerMenuElement = <HeaderMenu />;

const AppNavigator = () => {
    return (
        <Stack.Navigator initialRouteName="Home" id={undefined}>
            <Stack.Screen name="Home" component={HomeScreen}
                options={{
                    headerTitle: 'Expenses',
                    headerRight: () => headerMenuElement
                }} />
            <Stack.Screen name="AddExpense" component={AddExpenseScreen} />
        </Stack.Navigator>
    );
}

export default AppNavigator;
