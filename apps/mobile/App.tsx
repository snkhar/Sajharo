import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { readPublicRuntimeConfig } from "@kaamsathi/api";
import {
  brand,
  colors,
  radius,
  spacing,
  typography,
} from "@kaamsathi/shared";

const runtimeConfig = readPublicRuntimeConfig({
  EXPO_PUBLIC_SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL,
  EXPO_PUBLIC_SUPABASE_ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
});

const surfaces = [
  {
    title: "Customer",
    detail: "Request trusted help for a job.",
  },
  {
    title: "Worker",
    detail: "Find work from the same application.",
  },
  {
    title: "Android and iOS",
    detail: "This Expo project targets both phone platforms.",
  },
] as const;

export default function App() {
  return (
    <ScrollView
      bounces={false}
      contentContainerStyle={styles.page}
      style={styles.screen}
    >
      <StatusBar style="light" />
      <View style={styles.hero}>
        <View style={styles.mark}>
          <Text style={styles.markText}>KS</Text>
        </View>
        <Text style={styles.name}>{brand.name}</Text>
        <Text style={styles.tagline}>{brand.tagline}</Text>
      </View>

      <View style={styles.body}>
        {surfaces.map((surface) => (
          <View key={surface.title} style={styles.card}>
            <Text style={styles.cardTitle}>{surface.title}</Text>
            <Text style={styles.cardDetail}>{surface.detail}</Text>
          </View>
        ))}
        <Text style={styles.status}>
          {runtimeConfig.supabaseConfigured
            ? "Supabase public configuration detected."
            : "Supabase public configuration is waiting for environment values."}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.backgroundMuted,
  },
  page: {
    flexGrow: 1,
    backgroundColor: colors.backgroundMuted,
  },
  hero: {
    backgroundColor: colors.primary,
    paddingTop: spacing.xxxl,
    paddingBottom: spacing.xxl,
    paddingHorizontal: spacing.lg,
  },
  mark: {
    alignItems: "center",
    justifyContent: "center",
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.onPrimary,
  },
  markText: {
    color: colors.primary,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
  },
  name: {
    marginTop: spacing.md,
    color: colors.onPrimary,
    fontSize: typography.fontSize.xxl,
    lineHeight: typography.fontSize.xxl * typography.lineHeight.tight,
    fontWeight: typography.fontWeight.bold,
  },
  tagline: {
    marginTop: spacing.sm,
    maxWidth: 320,
    color: colors.onPrimaryMuted,
    fontSize: typography.fontSize.lg,
    lineHeight: typography.fontSize.lg * typography.lineHeight.normal,
  },
  body: {
    gap: spacing.md,
    padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  cardTitle: {
    color: colors.primary,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
  },
  cardDetail: {
    marginTop: spacing.sm,
    color: colors.textMuted,
    fontSize: typography.fontSize.md,
    lineHeight: typography.fontSize.md * typography.lineHeight.normal,
  },
  status: {
    color: colors.textMuted,
    fontSize: typography.fontSize.sm,
    lineHeight: typography.fontSize.sm * typography.lineHeight.relaxed,
  },
});
