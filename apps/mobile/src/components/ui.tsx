import type { ReactNode } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View, type PressableProps, type TextStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useCustomer } from "../theme/customer-context";

type WeightName = "regular" | "medium" | "semibold" | "bold";

export function useTokens() {
  const customer = useCustomer();
  const weight = (name: WeightName): TextStyle["fontWeight"] => {
    const value = customer.config.typography.weight[name];
    if (value >= 700) return "700";
    if (value >= 600) return "600";
    if (value >= 500) return "500";
    return "400";
  };
  return { ...customer, weight };
}

export function Screen({
  children,
  scroll = true,
  padded = true,
}: {
  children: ReactNode;
  scroll?: boolean;
  padded?: boolean;
}) {
  const { colors, config } = useTokens();
  const insets = useSafeAreaInsets();
  const pad = padded ? config.layout.space.lg : 0;
  const body = scroll ? (
    <ScrollView
      contentContainerStyle={{
        paddingHorizontal: pad,
        paddingTop: pad,
        paddingBottom: insets.bottom + config.layout.space.xxl,
        gap: config.layout.space.md,
      }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={{ flex: 1, paddingHorizontal: pad, paddingTop: pad }}>{children}</View>
  );

  return <View style={[styles.fill, { backgroundColor: colors.canvas }]}>{body}</View>;
}

export function AppText({
  children,
  size = "md",
  tone = "text",
  weight = "regular",
}: {
  children: ReactNode;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "xxl";
  tone?: "text" | "muted" | "accent" | "hero" | "heroMuted" | "onAccent";
  weight?: WeightName;
}) {
  const { colors, config, weight: fontWeight } = useTokens();
  const color = {
    text: colors.text,
    muted: colors.muted,
    accent: colors.accent,
    hero: colors.heroText,
    heroMuted: colors.heroMuted,
    onAccent: colors.onAccent,
  }[tone];
  return (
    <Text
      style={{
        color,
        fontSize: config.typography.size[size],
        lineHeight: config.typography.size[size] * config.typography.lineHeight.normal,
        fontWeight: fontWeight(weight),
      }}
    >
      {children}
    </Text>
  );
}

export function DemoNote({ children }: { children: string }) {
  const { colors, config, copy } = useTokens();
  return (
    <View
      style={{
        backgroundColor: colors.successSoft,
        borderRadius: config.radius.lg,
        padding: config.layout.space.md,
        gap: 4,
      }}
    >
      <AppText size="xs" tone="text" weight="bold">
        {copy.common.demo}
      </AppText>
      <Text style={{ color: colors.text, fontSize: config.typography.size.sm, lineHeight: 18 }}>{children}</Text>
    </View>
  );
}

export function Surface({ children, glow = false }: { children: ReactNode; glow?: boolean }) {
  const { colors, config } = useTokens();
  return (
    <View
      style={{
        backgroundColor: colors.surface,
        borderColor: glow ? colors.accent : colors.border,
        borderWidth: 1,
        borderRadius: config.card.radius,
        padding: config.card.padding,
        gap: config.layout.space.sm,
      }}
    >
      {children}
    </View>
  );
}

export function PrimaryButton({
  label,
  onPress,
  disabled,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  const { colors, config, weight } = useTokens();
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: config.button.height.lg,
        borderRadius: config.button.radius,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.accent,
        opacity: disabled ? 0.45 : pressed ? 0.88 : 1,
        transform: [{ scale: pressed ? 0.98 : 1 }],
      })}
    >
      <Text
        style={{
          color: colors.onAccent,
          fontSize: config.typography.size.md,
          lineHeight: config.typography.size.md * config.typography.lineHeight.normal,
          fontWeight: weight("bold"),
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function GhostButton({ label, onPress }: { label: string; onPress: () => void }) {
  const { colors, config, weight } = useTokens();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: config.button.height.md,
        borderRadius: config.button.radius,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: colors.border,
        opacity: pressed ? 0.8 : 1,
      })}
    >
      <Text
        style={{
          color: colors.text,
          fontSize: config.typography.size.md,
          lineHeight: config.typography.size.md * config.typography.lineHeight.normal,
          fontWeight: weight("semibold"),
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function Chip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}) {
  const { colors, config, weight } = useTokens();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => ({
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: config.radius.pill,
        borderWidth: 1,
        borderColor: selected ? colors.accent : colors.border,
        backgroundColor: selected ? colors.accent : "transparent",
        opacity: pressed ? 0.85 : 1,
      })}
    >
      <Text
        style={{
          color: selected ? colors.onAccent : colors.text,
          fontSize: config.typography.size.sm,
          lineHeight: config.typography.size.sm * config.typography.lineHeight.normal,
          fontWeight: weight("semibold"),
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function SectionTitle({ title, detail }: { title: string; detail?: string }) {
  return (
    <View style={{ gap: 4 }}>
      <AppText size="lg" weight="bold">
        {title}
      </AppText>
      {detail ? (
        <AppText size="sm" tone="muted">
          {detail}
        </AppText>
      ) : null}
    </View>
  );
}

export function PressCard({ children, onPress, glow = false }: { children: ReactNode; onPress: () => void; glow?: boolean } & Pick<PressableProps, "onPress">) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1, transform: [{ scale: pressed ? 0.985 : 1 }] })}>
      <Surface glow={glow}>{children}</Surface>
    </Pressable>
  );
}

export function ChipRow({ children }: { children: ReactNode }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  chipRow: { gap: 8, paddingRight: 8 },
});
