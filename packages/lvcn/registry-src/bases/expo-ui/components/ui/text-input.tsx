import * as React from 'react';
import { TextInput as ExpoTextInput } from '@expo/ui';
import { LvcnExpoHost, type LvcnExpoHostProps } from '@/lib/expo-ui-host';

export type TextInputProps = React.ComponentProps<typeof ExpoTextInput> & {
  hostProps?: Omit<LvcnExpoHostProps, 'children'>;
};

/**
 * Native @expo/ui TextInput (SwiftUI on iOS, Jetpack Compose on Android, JS on web).
 * Requires Expo SDK 56+.
 */
export function TextInput({ hostProps, ...props }: TextInputProps) {
  return (
    <LvcnExpoHost
      matchContents={{ vertical: true }}
      {...hostProps}
      style={[{ width: '100%' }, hostProps?.style]}
    >
      <ExpoTextInput {...props} />
    </LvcnExpoHost>
  );
}
