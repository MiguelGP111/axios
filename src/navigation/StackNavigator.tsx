import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";

const StackNavigator = () => {

    return(
        <StackNavigator.Navigator initialRouteName="Home">
            <Stack.Screen 
                name="Home"
                component={HomeScreen}
                options={{title : 'Init'}}
            />
        </StackNavigator.Navigator>
    )
}

export default StackNavigator