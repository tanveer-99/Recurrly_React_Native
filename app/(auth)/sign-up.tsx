import { Link } from "expo-router";
import React from "react";
import { View } from "react-native";

const signUp = () => {
  return (
    <View>
      <Link href="/(auth)/sign-in">Sign in</Link>
    </View>
  );
};

export default signUp;
