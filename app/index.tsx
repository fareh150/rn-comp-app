import { animationMenuRoutes } from '@/constants/Routes';
import { Href, Link } from 'expo-router';
import { View } from 'react-native';
const ComponentsApp = () => {
  return (
    <View>
      {
        animationMenuRoutes.map((route) => (
          <Link key={route.name} href={route.name.split('/')[0] as Href}>
            {route.title}
          </Link>
        ))
      }
    </View>
  );
};
export default ComponentsApp;
