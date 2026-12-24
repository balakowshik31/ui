import * as React from 'react';
import { BottomSheet as ExpoBottomSheet } from '@expo/ui';

export type BottomSheetProps = React.ComponentProps<typeof ExpoBottomSheet>;

/**
 * Native @expo/ui BottomSheet (SwiftUI on iOS, Jetpack Compose on Android, HTML <dialog> on web).
 * Per official Expo UI docs, universal BottomSheet renders outside <Host>.
 * Requires Expo SDK 56+.
 */
export function BottomSheet(props: BottomSheetProps) {
  return <ExpoBottomSheet {...props} />;
}
