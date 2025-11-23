import { StyleSheet, Text, TextProps } from "react-native";
import { COLORS } from "../constants/ui";

type StyledTextProps = TextProps & {
  variant?: "primary" | "title" | "subtitle" | "heading" | "small";
};

const StyledText = ({
  style,
  variant = "primary",
  ...props
}: StyledTextProps) => {
  return (
    <Text
      style={[
        styles.base,
        variant === "title" ? styles.title : null,
        variant === "subtitle" ? styles.subtitle : null,
        variant === "heading" ? styles.heading : null,
        variant === "small" ? styles.small : null,
        ,
        style,
      ]}
      {...props}
    />
  );
};

//////////////////// STYLES ////////////////////

const styles = StyleSheet.create({
  base: {
    color: COLORS.PRIMARY_TEXT,
    // flex: 1
  },
  title: {
    fontSize: 32,
    lineHeight: 36,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "300",
  },
  heading: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: "600",
  },
  small: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: "400",
  },
});

export default StyledText;
