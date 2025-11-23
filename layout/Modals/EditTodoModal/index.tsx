import StyledButton from "@components/StyledButton";
import StyledInput from "@components/StyledInput";
import StyledModal from "@components/StyledModal";
import StyledText from "@components/StyledText";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { ITodo } from "types/todo";

type EditTodoModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (title: string) => void;
  title: ITodo["title"];
};

const EditTodoModal = ({
  isOpen,
  onClose,
  onUpdate,
  title,
}: EditTodoModalProps) => {
  const [updatedTitle, setUpdatedTitle] = useState(title);
  const [inputError, setinputError] = useState(false);

  const onPressSave = () => {
    if (!updatedTitle) {
      setinputError(true);
      return;
    }
    onUpdate(updatedTitle);
    onClose();
  };

  useEffect(() => {
    if (inputError && updatedTitle) {
      setinputError(false);
    }
  }, [updatedTitle]);

  useEffect(() => {
    setUpdatedTitle(title);
  }, [isOpen]);

  return (
    <StyledModal isOpen={isOpen} onClose={onClose}>
      <View style={styles.modalContentContainer}>
        <StyledText variant="heading">Edit Todo</StyledText>
        <View style={styles.inputContainer}>
          <StyledInput
            value={updatedTitle}
            onChangeText={setUpdatedTitle}
            placeholder="Edit Todo..."
            isError={inputError}
          />
        </View>
        <View style={styles.buttonsContainer}>
          <StyledButton bgColor="cancel" label="Close" onPress={onClose} />
          <StyledButton
            bgColor="success"
            label="Save"
            onPress={onPressSave}
            disabled={inputError}
          />
        </View>
      </View>
    </StyledModal>
  );
};

export default EditTodoModal;

const styles = StyleSheet.create({
  modalContentContainer: {
    gap: 20,
  },
  inputContainer: {
    minHeight: 50,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
  },
});
