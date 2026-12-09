import { registerRootComponent } from 'expo';
import App from './App';
import MeasurementTestScreen from './tests/MeasurementTestScreen';

const showTests = __DEV__ && process.env.EXPO_PUBLIC_MEASUREMENT_TESTS === '1';
registerRootComponent(showTests ? MeasurementTestScreen : App);
