import { useState } from "react";
import { CommonActions } from "@react-navigation/native";
import { Image, Modal, Pressable, ScrollView, TextInput, useWindowDimensions, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { categoryPhotos, heroPhoto, portraits } from "../assets/visuals";
import { locationIds, professionals, serviceCategories } from "../content/customer";
import { fill } from "../i18n";
import { AppText, Chip, PressCard, Screen, SectionTitle, useTokens } from "../components/ui";
import type { HomeStackParamList } from "../navigation/types";

type Props = NativeStackScreenProps<HomeStackParamList, "HomeMain">;

export function HomeScreen({ navigation }: Props) {
  const { colors, config, location, setLocation, weight, copy, language, setLanguage, appearance, setTheme } = useTokens();
  const { width } = useWindowDimensions();
  const [picker, setPicker] = useState(false);
  const cardWidth = Math.max(148, Math.min(176, width * 0.44));
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const place = copy.locations[location];
  const people = professionals.filter((person) => {
    const profile = copy.professionals[person.id];
    return `${person.name} ${profile.role} ${profile.skills.join(" ")}`.toLowerCase().includes(needle);
  });

  return (
    <Screen>
      <View style={{ borderRadius: config.radius.xl, overflow: "hidden", minHeight: 250, backgroundColor: colors.hero }}>
        <View style={{ height: 188, overflow: "hidden" }}>
          <Image source={heroPhoto} resizeMode="cover" style={{ width: "100%", height: 248 }} />
        </View>
        <View style={{ padding: config.layout.space.lg, gap: 8 }}>
          <View style={{ flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10, flexShrink: 1 }}>
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 12,
                  backgroundColor: colors.accent,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Ionicons name="home" size={18} color={colors.onAccent} />
              </View>
              <AppText size="lg" tone="hero" weight="bold">
                {copy.common.brand}
              </AppText>
            </View>
            <View style={{ alignItems: "flex-end", gap: 6 }}>
              <HeaderChoice
                options={[
                  { id: "ne", label: copy.home.langNe },
                  { id: "en", label: copy.home.langEn },
                ]}
                selected={language}
                onSelect={setLanguage}
              />
              <HeaderChoice
                options={[
                  { id: "light", label: copy.settings.light, icon: "sunny" },
                  { id: "dark", label: copy.settings.dark, icon: "moon" },
                ]}
                selected={appearance}
                onSelect={setTheme}
              />
            </View>
          </View>
          <AppText size="xl" tone="hero" weight="bold">
            {copy.home.greeting}
          </AppText>
          <AppText size="sm" tone="heroMuted">
            {fill(copy.home.partner, { place })}
          </AppText>
          <Pressable
            accessibilityRole="button"
            onPress={() => setPicker(true)}
            style={{
              alignSelf: "flex-start",
              flexDirection: "row",
              alignItems: "center",
              gap: 6,
              paddingHorizontal: 12,
              paddingVertical: 8,
              borderRadius: config.radius.pill,
              borderWidth: 1,
              borderColor: colors.border,
            }}
          >
            <Ionicons name="location" size={16} color={colors.accent} />
            <AppText size="sm" tone="hero" weight="semibold">
              {place}
            </AppText>
          </Pressable>
        </View>
      </View>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 8,
          minHeight: 52,
          borderRadius: config.radius.pill,
          borderWidth: 1,
          borderColor: colors.border,
          backgroundColor: colors.surface,
          paddingHorizontal: 14,
        }}
      >
        <Ionicons name="search" size={18} color={colors.muted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder={copy.home.search}
          placeholderTextColor={colors.muted}
          style={{ flex: 1, color: colors.text, fontSize: config.typography.size.md, fontWeight: weight("medium") }}
        />
      </View>

      <PressCard glow onPress={() => navigation.navigate("DailyWage")}>
        <AppText size="xs" tone="accent" weight="bold">
          {copy.home.assigned}
        </AppText>
        <AppText size="lg" weight="bold">
          {copy.home.labourTitle}
        </AppText>
        <AppText size="sm" tone="muted">
          {copy.home.labourBody}
        </AppText>
      </PressCard>

      <PressCard
        onPress={() =>
          navigation.dispatch(CommonActions.navigate({ name: "Explore", params: { screen: "ExploreMain" } }))
        }
      >
        <AppText size="xs" tone="accent" weight="bold">
          {copy.home.choose}
        </AppText>
        <AppText size="lg" weight="bold">
          {copy.home.servicesTitle}
        </AppText>
        <AppText size="sm" tone="muted">
          {copy.home.servicesBody}
        </AppText>
      </PressCard>

      <SectionTitle title={copy.home.categories} detail={copy.home.categoriesDetail} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} decelerationRate="fast" snapToInterval={cardWidth + 12}>
        <View style={{ flexDirection: "row", gap: 12 }}>
          {serviceCategories.map((category) => (
            <Pressable
              key={category.id}
              onPress={() =>
                navigation.dispatch(
                  CommonActions.navigate({
                    name: "Explore",
                    params: { screen: "ServiceDetail", params: { categoryId: category.id } },
                  }),
                )
              }
              style={({ pressed }) => ({
                width: cardWidth,
                height: 196,
                borderRadius: config.card.radius,
                overflow: "hidden",
                borderWidth: 1,
                borderColor: colors.border,
                opacity: pressed ? 0.9 : 1,
              })}
            >
              <Image source={categoryPhotos[category.id]} style={{ width: "100%", height: "100%" }} resizeMode="cover" />
              <View style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 72, backgroundColor: colors.hero, opacity: 0.72 }} />
              <View style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: 12 }}>
                <AppText size="sm" tone="hero" weight="bold">
                  {copy.categories[category.id].label}
                </AppText>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <SectionTitle title={copy.home.featured} detail={copy.home.featuredDetail} />
      {people.map((person) => (
        <PressCard
          key={person.id}
          onPress={() =>
            navigation.dispatch(
              CommonActions.navigate({
                name: "Explore",
                params: { screen: "Professional", params: { professionalId: person.id } },
              }),
            )
          }
        >
          <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
            <Image source={portraits[person.portrait]} style={{ width: 64, height: 72, borderRadius: config.radius.md }} />
            <View style={{ flex: 1, gap: 2 }}>
              <AppText weight="bold">{person.name}</AppText>
              <AppText size="sm" tone="muted">
                {copy.professionals[person.id].role}
              </AppText>
              <AppText size="xs" tone="accent" weight="semibold">
                {fill(copy.home.demoRating, { rating: person.rating.toFixed(1) })}
              </AppText>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.muted} />
          </View>
        </PressCard>
      ))}
      {people.length === 0 ? <AppText tone="muted">{copy.home.noProfiles}</AppText> : null}

      <Modal transparent visible={picker} animationType="fade" onRequestClose={() => setPicker(false)}>
        <View style={{ flex: 1, justifyContent: "flex-end" }}>
          <Pressable onPress={() => setPicker(false)} style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, backgroundColor: colors.hero, opacity: 0.72 }} />
          <Pressable
            style={{
              backgroundColor: colors.surface,
              padding: config.layout.space.lg,
              borderTopLeftRadius: config.radius.xl,
              borderTopRightRadius: config.radius.xl,
              gap: 10,
            }}
          >
            <AppText weight="bold">{copy.home.chooseLocation}</AppText>
            {locationIds.map((item) => (
              <Chip
                key={item}
                label={copy.locations[item]}
                selected={item === location}
                onPress={() => {
                  setLocation(item);
                  setPicker(false);
                }}
              />
            ))}
          </Pressable>
        </View>
      </Modal>
    </Screen>
  );
}

function HeaderChoice<T extends string>({
  options,
  selected,
  onSelect,
}: {
  options: { id: T; label: string; icon?: "sunny" | "moon" }[];
  selected: T;
  onSelect: (id: T) => void;
}) {
  const { colors, config } = useTokens();
  return (
    <View
      style={{
        flexDirection: "row",
        borderRadius: config.radius.pill,
        borderWidth: 1,
        borderColor: colors.border,
        overflow: "hidden",
      }}
    >
      {options.map((option) => {
        const active = option.id === selected;
        return (
          <Pressable
            key={option.id}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onSelect(option.id)}
            style={{
              minHeight: 30,
              paddingHorizontal: 8,
              flexDirection: "row",
              alignItems: "center",
              gap: 4,
              backgroundColor: active ? colors.accent : "transparent",
            }}
          >
            {option.icon ? <Ionicons name={option.icon} size={12} color={active ? colors.onAccent : colors.heroText} /> : null}
            <AppText size="xs" tone={active ? "onAccent" : "hero"} weight="bold">
              {option.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
