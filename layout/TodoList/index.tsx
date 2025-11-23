import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { ITodo } from "../../types/todo";
import Todo from "../Todo";

type TodoListProps = {
  todos: ITodo[];
  onCheckTodo: (id: ITodo["id"]) => void;
  onPressDelete: (id: ITodo["id"]) => void;
  onUpdateTitle: (id: ITodo["id"], title: ITodo["title"]) => void;
};

const TodoList = ({
  todos,
  onCheckTodo,
  onPressDelete,
  onUpdateTitle,
}: TodoListProps) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={todos}
        keyExtractor={(todo) => todo.id.toString()}
        renderItem={({ item }) => (
          <Todo
            id={item.id}
            title={item.title}
            isCompleted={item.isCompleted}
            onCheck={onCheckTodo}
            onDelete={onPressDelete}
            onUpdate={onUpdateTitle}
          />
        )}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled={true}
        contentContainerStyle={{ paddingBottom: 16 }}
      />
    </View>
  );
};

export default TodoList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
