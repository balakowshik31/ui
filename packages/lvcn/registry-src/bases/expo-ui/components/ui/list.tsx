import * as React from 'react';
import { List as ExpoList } from '@expo/ui';
import { LvcnExpoHost, type LvcnExpoHostProps } from '@/lib/expo-ui-host';

export type ListProps = React.ComponentProps<typeof ExpoList> & {
  hostProps?: Omit<LvcnExpoHostProps, 'children'>;
};

/**
 * Native @expo/ui List (SwiftUI on iOS, Jetpack Compose on Android, JS on web).
 * Requires Expo SDK 56+.
 */
export function List({ hostProps, ...props }: ListProps) {
  return (
    <LvcnExpoHost matchContents={false} {...hostProps}>
      <ExpoList {...props} />
    </LvcnExpoHost>
  );
}
