import * as React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faHome, faNewspaper, faCog, faFolder, faUserFriends } from '@fortawesome/free-solid-svg-icons'
import Home from './Home';
import Archive from './Archive';
import Feeds from './Feeds';
import Friends from './Friends';
import Settings from './Settings';
import CustomHeader from '../../components/Header';


const Tab = createBottomTabNavigator();

const Router = () => {
    return (
      <Tab.Navigator screenOptions={({ route }) => ({
        header: props => <CustomHeader {...props} />,
        tabBarLabelStyle: {
          fontSize: 12,
          fontFamily: "Poppins-Regular"
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          let iconColor = focused ? "#0275d8" : color;

          if (route.name === 'Home') {
            iconName = faHome;
          } else if (route.name === 'Feeds') {
            iconName = faNewspaper;
          } else if (route.name === 'Friends') {
            iconName = faUserFriends;
          } else if (route.name === 'Archive') {
            iconName = faFolder;
          } else if (route.name === 'Settings') {
            iconName = faCog;
          }
          return <FontAwesomeIcon color={iconColor} icon={iconName} size={size} />
        },
        tabBarActiveTintColor: '#0275d8',
        tabBarInactiveTintColor: 'gray',
      })}>
        <Tab.Screen name="Home" component={Home} />
        <Tab.Screen name="Feeds" component={Feeds} />
        <Tab.Screen name="Friends" component={Friends} />
        <Tab.Screen name="Archive" component={Archive} />
        <Tab.Screen name="Settings" component={Settings} />
      </Tab.Navigator>
    );
}

export default Router;