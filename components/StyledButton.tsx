import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";
import { COLORS } from "../constants/ui";
import StyledText from "./StyledText";

type StyledButtonProps = TouchableOpacityProps & {
  label?: string;
  icon?: React.ComponentProps<typeof Ionicons>["name"];
  size?: "small" | "medium" | "large";
  variant?: "primary" | "delete";
  bgColor?: "success" | "cancel";
};

const StyledButton = ({
  label,
  icon,
  size = "medium",
  variant = "primary",
  disabled,
  bgColor,
  ...props
}: StyledButtonProps) => {
  const textVariant = (() => {
    if (size === "large") return "heading";
    return "small";
  })();

  return (
    <TouchableOpacity
      style={[
        styles.base,
        disabled ? styles.disabled : null,
        size === "small" ? styles.small : null,
        size === "large" ? styles.large : null,
        variant === "delete" ? styles.delete : null,
        bgColor === "success" ? styles.success : null,
        bgColor === "cancel" ? styles.cancel : null,
      ]}
      {...props}
      disabled={disabled}
    >
      {label && <StyledText variant={textVariant}>{label}</StyledText>}
      {icon && <Ionicons name={icon} size={18} color={COLORS.PRIMARY_TEXT} />}
    </TouchableOpacity>
  );
};

export default StyledButton;

const styles = StyleSheet.create({
  base: {
    backgroundColor: COLORS.PRIMARY_ACTIVE_BUTTON,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 1,
  },
  small: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  medium: {},
  large: {
    paddingHorizontal: 30,
  },
  primary: {},
  delete: {
    backgroundColor: COLORS.PRIMARY_DELETE_TODO,
  },
  disabled: {
    opacity: 0.3,
  },
  success: {
    backgroundColor: COLORS.SUCCESS_COLOR,
  },
  cancel: {
    backgroundColor: COLORS.PRIMARY_DELETE_TODO,
  },
});
