import { useState } from "react";
import { CommonActions } from "@react-navigation/native";
import { Image, Modal, Pressable, ScrollView, TextInput, useWindowDimensions, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { categoryPhotos, heroPhoto, portraits } from "../assets/visuals";
import { locations, professionals, serviceCategories } from "../content/customer";
import { AppText, Chip, PressCard, Screen, SectionTitle, Surface, useTokens } from "../components/ui";
import type { HomeStackParamList } from "../navigation/types";

type Props = NativeStackScreenProps<HomeStackParamList, "HomeMain">;

export function HomeScreen({ navigation }: Props) {
  const { colors, config, location, setLocation, weight } = useTokens();
  const { width } = useWindowDimensions();
  const [picker, setPicker] = useState(false);
  const cardWidth = Math.max(148, Math.min(176, width * 0.44));
  const queryState = useState("");
  const [query, setQuery] = queryState;
  const people = professionals.filter((person) =>
    `${person.name} ${person.role} ${person.skills.join(" ")}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <Screen>
      <View style={{ borderRadius: config.radius.xl, overflow: "hidden", minHeight: 250, backgroundColor: colors.hero }}>
        <View style={{ height: 188, overflow: "hidden" }}>
          <Image source={heroPhoto} resizeMode="cover" style={{ width: "100%", height: 248 }} />
        </View>
        <View style={{ padding: config.layout.space.lg, gap: 8 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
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
              KaamSathi
            </AppText>
          </View>
          <AppText size="xl" tone="hero" weight="bold">
            Namaste
          </AppText>
          <AppText size="sm" tone="heroMuted">
            Your trusted partner for every job around {location}.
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
              {location}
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
          placeholder="Search home services"
          placeholderTextColor={colors.muted}
          style={{ flex: 1, color: colors.text, fontSize: config.typography.size.md, fontWeight: weight("medium") }}
        />
      </View>

      <PressCard glow onPress={() => navigation.navigate("DailyWage")}>
        <AppText size="xs" tone="accent" weight="bold">
          PLATFORM ASSIGNED
        </AppText>
        <AppText size="lg" weight="bold">
          Daily Wage Labour
        </AppText>
        <AppText size="sm" tone="muted">
          Tell us the job. KaamSathi arranges and sends the workers.
        </AppText>
      </PressCard>

      <PressCard
        onPress={() =>
          navigation.dispatch(CommonActions.navigate({ name: "Explore", params: { screen: "ExploreMain" } }))
        }
      >
        <AppText size="xs" tone="accent" weight="bold">
          YOU CHOOSE
        </AppText>
        <AppText size="lg" weight="bold">
          Home Services
        </AppText>
        <AppText size="sm" tone="muted">
          Browse sample profiles and pick a specialist yourself.
        </AppText>
      </PressCard>

      <SectionTitle title="Popular categories" detail="Home services. Scroll sideways." />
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
              <View style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 64, backgroundColor: colors.hero, opacity: 0.72 }} />
              <View style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: 12 }}>
                <AppText size="sm" tone="hero" weight="bold">
                  {category.label}
                </AppText>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <SectionTitle title="Featured profiles" detail="Demo home-service previews. Not verified professionals." />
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
                {person.role}
              </AppText>
              <AppText size="xs" tone="accent" weight="semibold">
                Demo rating {person.rating.toFixed(1)}
              </AppText>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.muted} />
          </View>
        </PressCard>
      ))}
      {people.length === 0 ? <AppText tone="muted">No sample profiles match that search.</AppText> : null}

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
            <AppText weight="bold">Choose a location</AppText>
            {locations.map((item) => (
              <Chip
                key={item}
                label={item}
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
