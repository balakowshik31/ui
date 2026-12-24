import * as React from 'react';
import { BottomSheet as ExpoBottomSheet } from '@expo/ui';
import { LvcnExpoHost, type LvcnExpoHostProps } from '@/lib/expo-ui-host';

export type BottomSheetProps = React.ComponentProps<typeof ExpoBottomSheet> & {
  hostProps?: Omit<LvcnExpoHostProps, 'children'>;
};

/**
 * Native @expo/ui BottomSheet (SwiftUI on iOS, Jetpack Compose on Android, JS on web).
 * Requires Expo SDK 56+.
 */
export function BottomSheet({ hostProps, ...props }: BottomSheetProps) {
  return (
    <LvcnExpoHost matchContents={false} {...hostProps}>
      <ExpoBottomSheet {...props} />
    </LvcnExpoHost>
  );
}
