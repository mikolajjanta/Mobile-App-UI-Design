import { createBrowserRouter } from "react-router";
import { SplashScreen } from "./components/SplashScreen";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { LoginScreen } from "./components/LoginScreen";
import { RegisterScreen } from "./components/RegisterScreen";
import { PreferencesScreen } from "./components/PreferencesScreen";
import { MapScreen } from "./components/MapScreen";
import { RoutePlannerScreen } from "./components/RoutePlannerScreen";
import { RouteDetailsScreen } from "./components/RouteDetailsScreen";
import { ActiveNavigationScreen } from "./components/ActiveNavigationScreen";
import { SafetyAlertScreen } from "./components/SafetyAlertScreen";
import { ProfileScreen } from "./components/ProfileScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SplashScreen,
  },
  {
    path: "/welcome",
    Component: WelcomeScreen,
  },
  {
    path: "/login",
    Component: LoginScreen,
  },
  {
    path: "/register",
    Component: RegisterScreen,
  },
  {
    path: "/preferences",
    Component: PreferencesScreen,
  },
  {
    path: "/map",
    Component: MapScreen,
  },
  {
    path: "/route-planner",
    Component: RoutePlannerScreen,
  },
  {
    path: "/route-details",
    Component: RouteDetailsScreen,
  },
  {
    path: "/active-navigation",
    Component: ActiveNavigationScreen,
  },
  {
    path: "/safety-alert",
    Component: SafetyAlertScreen,
  },
  {
    path: "/profile",
    Component: ProfileScreen,
  },
]);
