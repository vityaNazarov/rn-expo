import StyledButton from "@components/StyledButton";
import StyledModal from "@components/StyledModal";
import StyledText from "@components/StyledText";
import React from "react";
import { StyleSheet, View } from "react-native";

type DeleteTodoModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onDelete: () => void;
};

const DeleteTodoModal = ({
  isOpen,
  onClose,
  onDelete,
}: DeleteTodoModalProps) => {
  return (
    <StyledModal isOpen={isOpen} onClose={onClose}>
      <View style={styles.modalContentContainer}>
        <StyledText variant="heading">Delete Todo</StyledText>
        <StyledText variant="subtitle">Really???</StyledText>
      </View>
      <View style={styles.buttonsContainer}>
        <StyledButton bgColor="cancel" label="Close" onPress={onClose} />
        <StyledButton bgColor="success" label="Delete" onPress={onDelete} />
      </View>
    </StyledModal>
  );
};

export default DeleteTodoModal;

const styles = StyleSheet.create({
  modalContentContainer: {
    gap: 20,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    marginTop: 10,
  },
});
