import * as React from 'react';
import { Checkbox as ExpoCheckbox } from '@expo/ui';
import { LvcnExpoHost, type LvcnExpoHostProps } from '@/lib/expo-ui-host';

export type CheckboxProps = React.ComponentProps<typeof ExpoCheckbox> & {
  hostProps?: Omit<LvcnExpoHostProps, 'children'>;
};

/**
 * Native @expo/ui Checkbox (SwiftUI on iOS, Jetpack Compose on Android, JS on web).
 * Requires Expo SDK 56+.
 */
export function Checkbox({ hostProps, ...props }: CheckboxProps) {
  return (
    <LvcnExpoHost {...hostProps}>
      <ExpoCheckbox {...props} />
    </LvcnExpoHost>
  );
}
