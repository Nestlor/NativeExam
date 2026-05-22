import { View, Text, Button, StyleSheet, Image, Pressable } from "react-native";
import type { Movie } from "@/types/models";

type Props = {
  movie: Movie;
  onOpen: () => void;
  onFav: () => void;
};

export default function MovieCard({ movie, onOpen, onFav }: Props) {
  return (
    <View style={styles.card}>
      {movie.poster && movie.poster !== "N/A" && (
        <Image
          source={{ uri: movie.poster }}
          style={styles.poster}
          resizeMode="contain"
        />
      )}

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {movie.title}
        </Text>

        <View style={styles.meta}>
          <Text style={styles.metaText}>Year: {movie.year}</Text>
          <Text style={styles.metaText}>Type: {movie.type}</Text>
        </View>

        {movie.imdb_rating && (
          <View style={styles.rating}>
            <Text style={styles.ratingText}>IMDb {movie.imdb_rating}</Text>
          </View>
        )}

        {movie.plot && (
          <Text style={styles.plot} numberOfLines={2}>
            {movie.plot}
          </Text>
        )}

        <View style={styles.buttons}>
          <Pressable
            style={({ pressed }) => [
              styles.button,
              styles.openBtn,
              pressed && { opacity: 0.7 },
            ]}
            onPress={onOpen}
          >
            <Text style={styles.buttonText}>View</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              styles.favBtn,
              pressed && { opacity: 0.7 },
            ]}
            onPress={onFav}
          >
            <Text style={styles.buttonText}>Save</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#f8f8f8",
    borderRadius: 10,
    marginHorizontal: 10,
    marginVertical: 8,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  poster: {
    width: 100,
    height: 150,
    backgroundColor: "#e0e0e0",
  },
  content: {
    flex: 1,
    padding: 12,
    justifyContent: "space-between",
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000",
    marginBottom: 8,
  },
  meta: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 8,
  },
  metaText: {
    fontSize: 12,
    color: "#666",
  },
  rating: {
    backgroundColor: "#fff3cd",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginBottom: 8,
    alignSelf: "flex-start",
  },
  ratingText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#856404",
  },
  plot: {
    fontSize: 11,
    color: "#555",
    marginBottom: 10,
    lineHeight: 16,
  },
  buttons: {
    flexDirection: "row",
    gap: 8,
  },
  button: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  openBtn: {
    backgroundColor: "#214469",
  },
  favBtn: {
    backgroundColor: "#3f38a1",
  },
  buttonText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
});