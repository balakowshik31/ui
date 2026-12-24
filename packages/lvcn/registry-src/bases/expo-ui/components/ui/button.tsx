import * as React from 'react';
import { Button as ExpoButton } from '@expo/ui';
import { LvcnExpoHost, type LvcnExpoHostProps } from '@/lib/expo-ui-host';

export type ButtonProps = React.ComponentProps<typeof ExpoButton> & {
  hostProps?: Omit<LvcnExpoHostProps, 'children'>;
};

/**
 * Native @expo/ui Button (SwiftUI on iOS, Jetpack Compose on Android, JS on web).
 * Requires Expo SDK 56+.
 */
export function Button({ hostProps, ...props }: ButtonProps) {
  return (
    <LvcnExpoHost {...hostProps}>
      <ExpoButton {...props} />
    </LvcnExpoHost>
  );
}
