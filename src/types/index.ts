import type { Theme } from '@mui/material/styles';

export type AnyRecord = Record<string, any>;

export interface StylesMap {
  [key: string]: any;
}

export type StylesOrCreator = StylesMap | ((theme: Theme) => StylesMap);

export interface WithStylesProps {
  classes?: Record<string, string>;
}

export interface AppAction<T = any> {
  type: string;
  payload?: T;
  [key: string]: any;
}

export type RootState = Record<string, any>;
