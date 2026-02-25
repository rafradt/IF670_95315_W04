import { Stack } from "expo-router";
import { Alert, ScrollView } from "react-native";
import { Avatar, Button, Card } from "react-native-paper";
import data from "../../data.json";

export default function Index() {
  return (
    <>
      <Stack.Screen options={{ title: "User List" }} />

      <ScrollView>
        {data.map((users, index) => (
          <Card key={index} style={{ margin: 10 }}>
            <Card.Title
              title={users.name}
              subtitle={users.email}
              left={() => (
                <Avatar.Image size={50} source={{ uri: users.photo_url }} />
              )}
            />

            <Card.Actions>
              <Button
                mode="contained"
                onPress={() => Alert.alert("User", users.name)}
              >
                View Profile
              </Button>
            </Card.Actions>
          </Card>
        ))}
      </ScrollView>
    </>
  );
}
