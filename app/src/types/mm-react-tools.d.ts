declare module '@machinemetrics/mm-react-tools' {
  import { ReactNode } from 'react';

  export interface MMProviderProps {
    children: ReactNode;
    clientId: string;
    clientSecret: string;
    scope: string;
    releaseStage: string;
    urls: {
      [key: string]: string;
    };
  }

  export interface MMAuthResult {
    logout: () => void;
  }

  export interface MMAppParamsResult {
    colorMode?: string;
  }

  export const MMProvider: React.FC<MMProviderProps>;
  export const PrivateLayout: React.FC;
  export const useMMAuth: () => MMAuthResult;
  export const useMMAppParams: () => MMAppParamsResult;
}
