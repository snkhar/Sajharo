import { useMemo, useState } from "react";
import { Image, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { categoryPhotos, portraits, type CategoryPhotoKey } from "../assets/visuals";
import { professionals, serviceCategories, type DemoProfessional, type ProfessionalId } from "../content/customer";
import { fill } from "../i18n";
import { AppText, Chip, ChipRow, DemoNote, PressCard, PrimaryButton, Screen, SectionTitle, Surface, useTokens } from "../components/ui";
import type { ExploreStackParamList } from "../navigation/types";

type ExploreProps = NativeStackScreenProps<ExploreStackParamList, "ExploreMain">;
type DetailProps = NativeStackScreenProps<ExploreStackParamList, "ServiceDetail">;
type ProfileProps = NativeStackScreenProps<ExploreStackParamList, "Professional">;

function isCategory(id: string): id is CategoryPhotoKey {
  return serviceCategories.some((item) => item.id === id);
}

function isProfessional(id: string): id is ProfessionalId {
  return professionals.some((item) => item.id === id);
}

export function ExploreScreen({ navigation }: ExploreProps) {
  const { colors, config, weight, copy } = useTokens();
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState<string>("all");
  const [topRated, setTopRated] = useState(false);
  const needle = query.trim().toLowerCase();
  const categories = serviceCategories.filter((item) => {
    const category = copy.categories[item.id];
    return `${category.label} ${category.summary}`.toLowerCase().includes(needle);
  });
  const people = professionals.filter((person) => {
    const profile = copy.professionals[person.id];
    const matchesQuery = `${person.name} ${profile.role} ${profile.skills.join(" ")}`.toLowerCase().includes(needle);
    const matchesCategory = categoryId === "all" || person.categoryId === categoryId;
    const matchesRating = !topRated || person.rating >= 4.8;
    return matchesQuery && matchesCategory && matchesRating;
  });

  return (
    <Screen>
      <AppText size="xl" weight="bold">
        {copy.explore.title}
      </AppText>
      <AppText tone="muted">{copy.explore.body}</AppText>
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
          placeholder={copy.explore.search}
          placeholderTextColor={colors.muted}
          style={{ flex: 1, color: colors.text, fontSize: config.typography.size.md, fontWeight: weight("medium") }}
        />
      </View>
      <SectionTitle title={copy.explore.filters} detail={copy.explore.filtersDetail} />
      <ChipRow>
        <Chip label={copy.explore.all} selected={categoryId === "all"} onPress={() => setCategoryId("all")} />
        {serviceCategories.map((item) => (
          <Chip
            key={item.id}
            label={copy.categories[item.id].label}
            selected={categoryId === item.id}
            onPress={() => setCategoryId(item.id)}
          />
        ))}
      </ChipRow>
      <Chip label={copy.explore.topRated} selected={topRated} onPress={() => setTopRated((value) => !value)} />

      <SectionTitle title={copy.explore.categories} />
      {categories.map((category) => (
        <PressCard key={category.id} onPress={() => navigation.navigate("ServiceDetail", { categoryId: category.id })}>
          <View style={{ flexDirection: "row", gap: 12 }}>
            <Image source={categoryPhotos[category.id]} style={{ width: 84, height: 84, borderRadius: config.radius.md }} />
            <View style={{ flex: 1, gap: 4 }}>
              <AppText weight="bold">{copy.categories[category.id].label}</AppText>
              <AppText size="sm" tone="muted">
                {copy.categories[category.id].summary}
              </AppText>
            </View>
          </View>
        </PressCard>
      ))}

      <SectionTitle title={copy.explore.profiles} detail={copy.explore.profilesDetail} />
      {people.map((person) => (
        <ProfessionalRow key={person.id} person={person} onPress={() => navigation.navigate("Professional", { professionalId: person.id })} />
      ))}
      {people.length === 0 ? <AppText tone="muted">{copy.explore.noProfiles}</AppText> : null}
    </Screen>
  );
}

export function ServiceDetailScreen({ route, navigation }: DetailProps) {
  const { copy, config } = useTokens();
  const categoryId = isCategory(route.params.categoryId) ? route.params.categoryId : undefined;
  const category = categoryId ? copy.categories[categoryId] : undefined;
  const people = professionals.filter((person) => person.categoryId === categoryId);
  if (!category || !categoryId) {
    return (
      <Screen>
        <AppText>{copy.explore.missingCategory}</AppText>
      </Screen>
    );
  }
  return (
    <Screen>
      <Image source={categoryPhotos[categoryId]} style={{ width: "100%", height: 220, borderRadius: config.radius.xl }} />
      <AppText size="xl" weight="bold">
        {category.label}
      </AppText>
      <AppText tone="muted">{category.summary}</AppText>
      <DemoNote>{copy.explore.detailNote}</DemoNote>
      <SectionTitle title={copy.explore.visitIncludes} />
      {category.includes.map((item) => (
        <Surface key={item}>
          <AppText weight="semibold">{item}</AppText>
        </Surface>
      ))}
      <SectionTitle title={copy.explore.profiles} detail={copy.explore.detailProfiles} />
      {people.length === 0 ? <AppText tone="muted">{copy.explore.noCategoryProfile}</AppText> : null}
      {people.map((person) => (
        <ProfessionalRow key={person.id} person={person} onPress={() => navigation.navigate("Professional", { professionalId: person.id })} />
      ))}
    </Screen>
  );
}

export function ProfessionalScreen({ route }: ProfileProps) {
  const { colors, config, copy } = useTokens();
  const person = useMemo(
    () => (isProfessional(route.params.professionalId) ? professionals.find((item) => item.id === route.params.professionalId) : undefined),
    [route.params.professionalId],
  );
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const [showError, setShowError] = useState(false);
  const [ready, setReady] = useState(false);
  if (!person) {
    return (
      <Screen>
        <AppText>{copy.explore.missingProfile}</AppText>
      </Screen>
    );
  }
  const profile = copy.professionals[person.id];

  function previewRequest() {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      setReady(false);
      setShowError(true);
      return;
    }
    setShowError(false);
    setReady(true);
  }

  const preview = ready && person ? fill(copy.explore.preview, { name: person.name, date }) : "";

  return (
    <Screen>
      <Image source={categoryPhotos[person.categoryId]} style={{ width: "100%", height: 200, borderRadius: config.radius.xl }} />
      <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
        <Image source={portraits[person.portrait]} style={{ width: 72, height: 80, borderRadius: config.radius.md }} />
        <View style={{ flex: 1, gap: 2 }}>
          <AppText size="lg" weight="bold">
            {person.name}
          </AppText>
          <AppText tone="muted">{profile.role}</AppText>
          <AppText size="sm" tone="accent" weight="bold">
            {fill(copy.explore.reviews, { rating: person.rating.toFixed(1), count: person.reviews })}
          </AppText>
        </View>
      </View>
      <DemoNote>{profile.summary}</DemoNote>
      <Surface>
        <AppText weight="semibold">{copy.explore.experience}</AppText>
        <AppText tone="muted">{profile.experience}</AppText>
      </Surface>
      <SectionTitle title={copy.explore.skills} />
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {profile.skills.map((skill) => (
          <Chip key={skill} label={skill} />
        ))}
      </View>
      <Surface>
        <AppText weight="semibold">{copy.explore.pricing}</AppText>
        <AppText tone="muted">{profile.price}</AppText>
      </Surface>
      <Surface>
        <AppText weight="semibold">{copy.explore.availability}</AppText>
        <AppText tone="muted">{profile.availability}</AppText>
      </Surface>
      <SectionTitle title={copy.explore.requestTitle} detail={copy.explore.requestDetail} />
      <TextInput
        value={date}
        onChangeText={setDate}
        placeholder={copy.explore.datePlaceholder}
        placeholderTextColor={colors.muted}
        style={{
          minHeight: 48,
          borderRadius: config.radius.md,
          borderWidth: 1,
          borderColor: colors.border,
          color: colors.text,
          paddingHorizontal: 12,
          backgroundColor: colors.surface,
        }}
      />
      <TextInput
        value={note}
        onChangeText={setNote}
        placeholder={copy.explore.notePlaceholder}
        placeholderTextColor={colors.muted}
        style={{
          minHeight: 80,
          borderRadius: config.radius.md,
          borderWidth: 1,
          borderColor: colors.border,
          color: colors.text,
          paddingHorizontal: 12,
          paddingTop: 12,
          backgroundColor: colors.surface,
          textAlignVertical: "top",
        }}
      />
      {showError ? <AppText tone="accent">{copy.explore.dateError}</AppText> : null}
      <PrimaryButton label={copy.explore.submit} onPress={previewRequest} />
      {preview ? (
        <Surface glow>
          <AppText weight="bold">{copy.common.demoPreview}</AppText>
          <AppText size="sm">{preview}</AppText>
          {note.trim() ? <AppText size="sm" tone="muted">{note.trim()}</AppText> : null}
        </Surface>
      ) : null}
    </Screen>
  );
}

function ProfessionalRow({ person, onPress }: { person: DemoProfessional; onPress: () => void }) {
  const { config, colors, copy } = useTokens();
  return (
    <PressCard onPress={onPress}>
      <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
        <Image source={portraits[person.portrait]} style={{ width: 64, height: 72, borderRadius: config.radius.md }} />
        <View style={{ flex: 1 }}>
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
  );
}
