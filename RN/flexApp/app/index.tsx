import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ElevatedCards from "./ElevatedCards";
import FlatCard from "./FlatCard";
import FancyCards from "./FancyCards";

export default function Index() {
  return (
    <SafeAreaView>
      <ScrollView>
        <FlatCard />
        <ElevatedCards />
        <FancyCards />
      </ScrollView>
    </SafeAreaView>
  );
}
