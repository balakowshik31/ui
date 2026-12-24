import * as React from 'react';
import { Slider as ExpoSlider } from '@expo/ui';
import { LvcnExpoHost, type LvcnExpoHostProps } from '@/lib/expo-ui-host';

export type SliderProps = React.ComponentProps<typeof ExpoSlider> & {
  hostProps?: Omit<LvcnExpoHostProps, 'children'>;
};

/**
 * Native @expo/ui Slider (SwiftUI on iOS, Jetpack Compose on Android, JS on web).
 * Requires Expo SDK 56+.
 */
export function Slider({ hostProps, ...props }: SliderProps) {
  return (
    <LvcnExpoHost
      matchContents={{ vertical: true }}
      {...hostProps}
      style={[{ width: '100%' }, hostProps?.style]}
    >
      <ExpoSlider {...props} />
    </LvcnExpoHost>
  );
}
