import * as React from 'react';
import { Picker as ExpoPicker } from '@expo/ui';
import { LvcnExpoHost, type LvcnExpoHostProps } from '@/lib/expo-ui-host';

export type PickerProps = React.ComponentProps<typeof ExpoPicker> & {
  hostProps?: Omit<LvcnExpoHostProps, 'children'>;
};

/**
 * Native @expo/ui Picker (SwiftUI on iOS, Jetpack Compose on Android, JS on web).
 * Requires Expo SDK 56+.
 */
export function Picker({ hostProps, ...props }: PickerProps) {
  const isWheel = props.appearance === 'wheel';

  return (
    <LvcnExpoHost
      matchContents={isWheel ? { vertical: true } : true}
      {...hostProps}
      style={isWheel ? [{ width: '100%' }, hostProps?.style] : hostProps?.style}
    >
      <ExpoPicker {...props} />
    </LvcnExpoHost>
  );
}
