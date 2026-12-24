import * as React from 'react';
import { Collapsible as ExpoCollapsible } from '@expo/ui';
import { LvcnExpoHost, type LvcnExpoHostProps } from '@/lib/expo-ui-host';

export type CollapsibleProps = React.ComponentProps<typeof ExpoCollapsible> & {
  hostProps?: Omit<LvcnExpoHostProps, 'children'>;
};

/**
 * Native @expo/ui Collapsible (SwiftUI on iOS, Jetpack Compose on Android, JS on web).
 * Requires Expo SDK 56+.
 */
export function Collapsible({ hostProps, ...props }: CollapsibleProps) {
  return (
    <LvcnExpoHost
      matchContents={{ vertical: true }}
      {...hostProps}
      style={[{ width: '100%' }, hostProps?.style]}
    >
      <ExpoCollapsible {...props} />
    </LvcnExpoHost>
  );
}
