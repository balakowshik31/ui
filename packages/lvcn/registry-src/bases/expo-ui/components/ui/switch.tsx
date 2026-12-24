import * as React from 'react';
import { Switch as ExpoSwitch } from '@expo/ui';
import { LvcnExpoHost, type LvcnExpoHostProps } from '@/lib/expo-ui-host';

export type SwitchProps = React.ComponentProps<typeof ExpoSwitch> & {
  hostProps?: Omit<LvcnExpoHostProps, 'children'>;
};

/**
 * Native @expo/ui Switch (SwiftUI on iOS, Jetpack Compose on Android, JS on web).
 * Requires Expo SDK 56+.
 */
export function Switch({ hostProps, ...props }: SwitchProps) {
  const isLabeled = Boolean(props.label);

  return (
    <LvcnExpoHost
      matchContents={isLabeled ? { vertical: true } : true}
      {...hostProps}
      style={isLabeled ? [{ width: '100%' }, hostProps?.style] : hostProps?.style}
    >
      <ExpoSwitch {...props} />
    </LvcnExpoHost>
  );
}
