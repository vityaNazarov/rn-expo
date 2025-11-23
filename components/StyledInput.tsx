import React from "react";
import { StyleSheet, TextInput, TextInputProps } from "react-native";
import { COLORS } from "../constants/ui";

type StyledTextInputProps = TextInputProps & {
  isError?: boolean;
};

const StyledInput = ({ isError, ...props }: StyledTextInputProps) => {
  return (
    <TextInput
      style={[styles.input, props.style, isError ? styles.error : null]}
      {...props}
      placeholderTextColor={COLORS.PRIMARY_PLACEHOLDER}
    />
  );
};

export default StyledInput;

const styles = StyleSheet.create({
  input: {
    flex: 1,
    height: 60,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 15,
    color: COLORS.PRIMARY_TEXT,
    borderColor: COLORS.PRIMARY_BORDER,
  },
  error: {
    borderColor: COLORS.PRIMARY_DELETE_TODO,
  },
});
