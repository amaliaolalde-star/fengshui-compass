export type RouteMode = 'daily' | 'workshop' | 'map';

export type RootStackParamList = {
  Splash: undefined;
  Home: undefined;
  DailyPulse: undefined;
  Workshop: undefined;
  Route: {
    title: string;
    cardIds: string[];
    mode: RouteMode;
  };
  MapPath: undefined;
  Card: {
    cardId: string;
  };
  Profile: undefined;
};
