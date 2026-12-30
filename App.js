import { useState } from "react";

import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
} from "react-native";

function StudentCard({ id, name, year, photoUrl, flagged, onToggleFlag }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: photoUrl }} style={styles.profileImage} />
      <View style={styles.studentInfo}>
        <Text style={styles.name}>{name}</Text>

        <Text style={styles.year}>{year}</Text>

        <Pressable
          onPress={onToggleFlag}
          style={({ pressed }) => [
            styles.flagButton,
            {
              backgroundColor: flagged ? "#d9534f" : "#4CAF50",
              opacity: pressed ? 0.7 : 1,
            },
          ]}
        >
          <Text style={styles.flagButtonText}>
            {flagged ? "flagged for advising" : "flag for advising"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

function StudentDirectory() {
  const [students, setStudents] = useState([
    {
      id: "s1",
      name: "Ana Cruz",
      year: "3rd Year",
      photoUrl: "https://i.pravatar.cc/100?img=1",
      flagged: false,
    },

    {
      id: "s2",
      name: "Bea Santos",
      year: "2nd Year",
      photoUrl: "https://i.pravatar.cc/100?img=2",
      flagged: false,
    },

    {
      id: "s3",
      name: "Cid Ramos",
      year: "4th Year",
      photoUrl: "https://i.pravatar.cc/100?img=3",
      flagged: false,
    },

    {
      id: "s4",
      name: "Dex Alonzo",
      year: "1st Year",
      photoUrl: "https://i.pravatar.cc/100?img=4",
      flagged: false,
    },

    {
      id: "s5",
      name: "Eli Tan",
      year: "3rd Year",
      photoUrl: "https://i.pravatar.cc/100?img=5",
      flagged: false,
    },
  ]);

  const [query, setQuery] = useState("");

  function toggleFlag(studentId) {
    setStudents((currentStudents) =>
      currentStudents.map((student) =>
        student.id === studentId
          ? { ...student, flagged: !student.flagged }
          : student,
      ),
    );
  }

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Student directory</Text>

      <TextInput style={styles.searchInput} placeholder="searching?" />

      <ScrollView style={styles.list}>
        {filteredStudents.map((student) => (
          <StudentCard
            key={student.id}
            id={student.id}
            name={student.name}
            year={student.year}
            photoUrl={student.photoUrl}
            flagged={student.flagged}
            onToggleFlag={() => toggleFlag(student.id)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

export default function App() {
  return <StudentDirectory />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F2",
    padding: 20,
    paddingTop: 60,
  },

  searchInput: {
    backgroundColor: "#ffffff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
  },

  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  list: {
    flex: 1,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
  },

  profileImage: {
    width: 50, //
    height: 50, //
    borderRadius: 25,
  },

  studentInfo: {
    flex: 1, //
    marginLeft: 12,
  },

  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#222222",
  },

  year: {
    fontSize: 13,
    color: "gray",
    marginTop: 4,
  },

  flagButton: {
    padding: 8,
    borderRadius: 6,
    marginTop: 10,
    alignSelf: "flex-start",
  },

  flagButtonText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "bold",
  },
});
