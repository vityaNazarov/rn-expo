import { GetFullFromDate } from "halpers/date";
import { StyleSheet, View } from "react-native";
import StyledText from "../../components/StyledText";
import { COLORS } from "../../constants/ui";

type HeaderProps = {
  totalTodos: number;
  completedTodos: number;
};

const Header = ({ totalTodos, completedTodos }: HeaderProps) => {
  const formatedDateNow = GetFullFromDate(new Date());

  return (
    <View style={styles.container}>
      <View style={styles.headerMainContent}>
        <StyledText variant="title">ToDo App</StyledText>
        <StyledText variant="subtitle">{formatedDateNow}</StyledText>
      </View>
      <StyledText>
        Completed: {completedTodos} / {totalTodos}
      </StyledText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 80,
    paddingBottom: 15,
    paddingHorizontal: 20,
    backgroundColor: COLORS.SECONDARY_BACKGROUND,
  },
  headerMainContent: {
    marginBottom: 20,
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
  },
});

export default Header;
