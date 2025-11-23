import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { COLORS } from "../constants/ui";

type StyledCheckboxProps = {
  cheked: boolean;
  onCheck: () => void;
};

const StyledCheckbox = ({ cheked, onCheck }: StyledCheckboxProps) => {
  return (
    <TouchableOpacity onPress={onCheck} style={styles.checkbox}>
      <Ionicons
        name={cheked ? "checkmark-circle" : "ellipse-outline"}
        size={24}
        color={cheked ? COLORS.SUCCESS_COLOR : COLORS.PRIMARY_BORDER}
      />
    </TouchableOpacity>
  );
};

export default StyledCheckbox;

const styles = StyleSheet.create({
  checkbox: {},
});
