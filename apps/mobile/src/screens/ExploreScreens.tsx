import { useMemo, useState } from "react";
import { Image, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { categoryPhotos, portraits } from "../assets/visuals";
import { professionals, serviceCategories, type DemoProfessional } from "../content/customer";
import { AppText, Chip, ChipRow, DemoNote, PressCard, PrimaryButton, Screen, SectionTitle, Surface, useTokens } from "../components/ui";
import type { ExploreStackParamList } from "../navigation/types";

type ExploreProps = NativeStackScreenProps<ExploreStackParamList, "ExploreMain">;
type DetailProps = NativeStackScreenProps<ExploreStackParamList, "ServiceDetail">;
type ProfileProps = NativeStackScreenProps<ExploreStackParamList, "Professional">;

export function ExploreScreen({ navigation }: ExploreProps) {
  const { colors, config, weight } = useTokens();
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState<string>("all");
  const [topRated, setTopRated] = useState(false);
  const needle = query.trim().toLowerCase();
  const categories = serviceCategories.filter((item) => item.label.toLowerCase().includes(needle));
  const people = professionals.filter((person) => {
    const matchesQuery = `${person.name} ${person.role} ${person.skills.join(" ")}`.toLowerCase().includes(needle);
    const matchesCategory = categoryId === "all" || person.categoryId === categoryId;
    const matchesRating = !topRated || person.rating >= 4.8;
    return matchesQuery && matchesCategory && matchesRating;
  });

  return (
    <Screen>
      <AppText size="xl" weight="bold">
        Home services
      </AppText>
      <AppText tone="muted">Choose a sample specialist. This flow does not assign a daily-wage crew.</AppText>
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
          placeholder="Search services or profiles"
          placeholderTextColor={colors.muted}
          style={{ flex: 1, color: colors.text, fontSize: config.typography.size.md, fontWeight: weight("medium") }}
        />
      </View>
      <SectionTitle title="Filters" detail="Demo filters only." />
      <ChipRow>
        <Chip label="All" selected={categoryId === "all"} onPress={() => setCategoryId("all")} />
        {serviceCategories.map((item) => (
          <Chip key={item.id} label={item.label} selected={categoryId === item.id} onPress={() => setCategoryId(item.id)} />
        ))}
      </ChipRow>
      <Chip label="Demo rating 4.8+" selected={topRated} onPress={() => setTopRated((value) => !value)} />

      <SectionTitle title="Categories" />
      {categories.map((category) => (
        <PressCard key={category.id} onPress={() => navigation.navigate("ServiceDetail", { categoryId: category.id })}>
          <View style={{ flexDirection: "row", gap: 12 }}>
            <Image source={categoryPhotos[category.id]} style={{ width: 84, height: 84, borderRadius: config.radius.md }} />
            <View style={{ flex: 1, gap: 4 }}>
              <AppText weight="bold">{category.label}</AppText>
              <AppText size="sm" tone="muted">
                {category.summary}
              </AppText>
            </View>
          </View>
        </PressCard>
      ))}

      <SectionTitle title="Sample profiles" detail="Not verified professionals." />
      {people.map((person) => (
        <ProfessionalRow key={person.id} person={person} onPress={() => navigation.navigate("Professional", { professionalId: person.id })} />
      ))}
      {people.length === 0 ? <AppText tone="muted">No sample profiles match these filters.</AppText> : null}
    </Screen>
  );
}

export function ServiceDetailScreen({ route, navigation }: DetailProps) {
  const category = serviceCategories.find((item) => item.id === route.params.categoryId);
  const people = professionals.filter((person) => person.categoryId === route.params.categoryId);
  if (!category) {
    return (
      <Screen>
        <AppText>That sample category is not available.</AppText>
      </Screen>
    );
  }
  return (
    <Screen>
      <Image source={categoryPhotos[category.id]} style={{ width: "100%", height: 220, borderRadius: 24 }} />
      <AppText size="xl" weight="bold">
        {category.label}
      </AppText>
      <AppText tone="muted">{category.summary}</AppText>
      <DemoNote>Home-service preview. Daily-wage labour uses a separate request and does not show these profiles.</DemoNote>
      <SectionTitle title="What a visit can include" />
      {category.includes.map((item) => (
        <Surface key={item}>
          <AppText weight="semibold">{item}</AppText>
        </Surface>
      ))}
      <SectionTitle title="Sample profiles" detail="Demo data only." />
      {people.length === 0 ? <AppText tone="muted">No sample profile is attached to this category yet.</AppText> : null}
      {people.map((person) => (
        <ProfessionalRow key={person.id} person={person} onPress={() => navigation.navigate("Professional", { professionalId: person.id })} />
      ))}
    </Screen>
  );
}

export function ProfessionalScreen({ route }: ProfileProps) {
  const { colors, config } = useTokens();
  const person = useMemo(
    () => professionals.find((item) => item.id === route.params.professionalId),
    [route.params.professionalId],
  );
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [preview, setPreview] = useState("");
  if (!person) {
    return (
      <Screen>
        <AppText>That sample profile is not available.</AppText>
      </Screen>
    );
  }

  function previewRequest() {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      setPreview("");
      setError("Enter a preferred date as YYYY-MM-DD.");
      return;
    }
    setError("");
    setPreview(`Demo only. A request for ${person?.name} on ${date} was not sent.`);
  }

  return (
    <Screen>
      <Image source={categoryPhotos[person.categoryId]} style={{ width: "100%", height: 200, borderRadius: 24 }} />
      <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
        <Image source={portraits[person.portrait]} style={{ width: 72, height: 80, borderRadius: config.radius.md }} />
        <View style={{ flex: 1, gap: 2 }}>
          <AppText size="lg" weight="bold">
            {person.name}
          </AppText>
          <AppText tone="muted">{person.role}</AppText>
          <AppText size="sm" tone="accent" weight="bold">
            Demo rating {person.rating.toFixed(1)} · {person.reviews} sample reviews
          </AppText>
        </View>
      </View>
      <DemoNote>{person.summary}</DemoNote>
      <Surface>
        <AppText weight="semibold">Experience</AppText>
        <AppText tone="muted">{person.experience}</AppText>
      </Surface>
      <SectionTitle title="Skills" />
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {person.skills.map((skill) => (
          <Chip key={skill} label={skill} />
        ))}
      </View>
      <Surface>
        <AppText weight="semibold">Pricing</AppText>
        <AppText tone="muted">{person.pricePlaceholder}</AppText>
      </Surface>
      <Surface>
        <AppText weight="semibold">Availability</AppText>
        <AppText tone="muted">{person.availabilityPlaceholder}</AppText>
      </Surface>
      <SectionTitle title="Request this sample profile" detail="This does not create a booking." />
      <TextInput
        value={date}
        onChangeText={setDate}
        placeholder="Preferred date YYYY-MM-DD"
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
        placeholder="Optional note"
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
      {error ? <AppText tone="accent">{error}</AppText> : null}
      <PrimaryButton label="Preview service request" onPress={previewRequest} />
      {preview ? (
        <Surface glow>
          <AppText weight="bold">Demo preview</AppText>
          <AppText size="sm">{preview}</AppText>
          {note.trim() ? <AppText size="sm" tone="muted">{note.trim()}</AppText> : null}
        </Surface>
      ) : null}
    </Screen>
  );
}

function ProfessionalRow({ person, onPress }: { person: DemoProfessional; onPress: () => void }) {
  const { config, colors } = useTokens();
  return (
    <PressCard onPress={onPress}>
      <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
        <Image source={portraits[person.portrait]} style={{ width: 64, height: 72, borderRadius: config.radius.md }} />
        <View style={{ flex: 1 }}>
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
  );
}
