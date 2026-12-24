import * as React from 'react';
import { useColorScheme } from 'react-native';
import { Host } from '@expo/ui';

export type LvcnExpoHostProps = React.ComponentProps<typeof Host>;

/**
 * Universal @expo/ui Host wrapper that follows the active color scheme by default
 * and forwards `seedColor` so SwiftUI tint, Android Material 3 tonal colors, and
 * web CSS variables stay aligned with your lvcn theme.
 */
export function LvcnExpoHost({
  colorScheme,
  matchContents = true,
  ...props
}: LvcnExpoHostProps) {
  const systemScheme = useColorScheme();
  const resolvedScheme =
    colorScheme ?? (systemScheme === 'dark' ? 'dark' : 'light');

  return (
    <Host
      colorScheme={resolvedScheme}
      matchContents={matchContents}
      {...props}
    />
  );
}
