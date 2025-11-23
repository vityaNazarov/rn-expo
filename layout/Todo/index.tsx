import DeleteTodoModal from "layout/Modals/DeleteTodoModal";
import EditTodoModal from "layout/Modals/EditTodoModal";
import React, { useState } from "react";
import { StyleSheet, Vibration, View } from "react-native";
import { ITodo } from "types/todo";
import StyledButton from "../../components/StyledButton";
import StyledCheckbox from "../../components/StyledCheckbox";
import StyledText from "../../components/StyledText";
import { COLORS } from "../../constants/ui";

type TodoProps = ITodo & {
  onCheck: (id: number) => void;
  onDelete: (id: number) => void;
  onUpdate: (id: number, title: string) => void;
};

const Todo = ({
  id,
  title,
  isCompleted,
  onCheck,
  onDelete,
  onUpdate,
}: TodoProps) => {
  //
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const onPressCheck = () => {
    onCheck(id);
  };

  const onConfirmDeleteId = () => {
    onDelete(id);
    Vibration.vibrate(50);
  };

  const onPressDelete = () => {
    setIsDeleteModalOpen(true);
  };

  return (
    <View style={[styles.container]}>
      <View style={styles.checkTitleContainer}>
        <StyledCheckbox cheked={isCompleted} onCheck={onPressCheck} />
        <StyledText
          style={[
            { textDecorationLine: isCompleted ? "line-through" : "none" },
          ]}
        >
          {title}
        </StyledText>
      </View>
      <View style={styles.buttonsContainer}>
        <StyledButton
          icon="pencil"
          size="small"
          onPress={() => setIsEditModalOpen(true)}
        />
        <EditTodoModal
          title={title}
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onUpdate={(title) => onUpdate(id, title)}
        />
        <StyledButton
          icon="trash"
          size="small"
          variant="delete"
          onPress={onPressDelete}
        />
        <DeleteTodoModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onDelete={onConfirmDeleteId}
        />
      </View>
    </View>
  );
};

export default Todo;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignContent: "center",
    justifyContent: "space-between",
    padding: 15,
    marginVertical: 8,
    backgroundColor: COLORS.SECONDARY_BACKGROUND,
  },
  checkTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  buttonsContainer: {
    flexDirection: "row",
    gap: 5,
  },
});
