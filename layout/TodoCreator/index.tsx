import React, { useEffect, useState } from "react";
import { Keyboard, StyleSheet, View } from "react-native";
import StyledButton from "../../components/StyledButton";
import StyledInput from "../../components/StyledInput";
import { ITodo } from "../../types/todo";

type TodoCreatorProps = {
  onAddTodo: (title: ITodo["title"]) => void;
};

const TodoCreator = ({ onAddTodo }: TodoCreatorProps) => {
  const [text, setText] = useState("");
  const [inputError, setInputError] = useState(false);

  useEffect(() => {
    if (inputError && text) {
      setInputError(false);
    }
  }, [text]);

  const onPressAdd = () => {
    if (!text) {
      setInputError(true);
      return;
    }
    onAddTodo(text);
    setText("");
    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <StyledInput
        isError={inputError}
        placeholder="Add Todo"
        value={text}
        onChangeText={setText}
      />
      <StyledButton
        label="+"
        onPress={onPressAdd}
        disabled={inputError}
        size="large"
      />
    </View>
  );
};

export default TodoCreator;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    gap: 10,
    marginVertical: 20,
  },
});
