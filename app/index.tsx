import useTodo from "hooks/useTodo";
import { StatusBar, StyleSheet, View } from "react-native";
import { COLORS } from "../constants/ui";
import Header from "../layout/Header";
import TodoCreator from "../layout/TodoCreator";
import TodoList from "../layout/TodoList";

export default function Index() {
  const {
    todos,
    addTodo,
    onPressDelete,
    onCheckTodo,
    onUpdateTitle,
    completedTodos,
  } = useTodo();

  return (
    <View style={styles.container}>
      <StatusBar barStyle={"light-content"} />
      <Header totalTodos={todos.length} completedTodos={completedTodos} />
      <TodoCreator onAddTodo={addTodo} />
      <TodoList
        todos={todos}
        onCheckTodo={onCheckTodo}
        onPressDelete={onPressDelete}
        onUpdateTitle={onUpdateTitle}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.PRIMARY_BACKGROUND,
  },
});
