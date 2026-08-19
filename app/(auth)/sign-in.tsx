import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const signIn = () => {
  return (
    <View>
      <Text>signIn</Text>
      <Link href="/(auth)/sign-up">Create an Account</Link>
      <Link href="/" className="mt-4 rounded bg-primary text-white p-4">
        Home
      </Link>
    </View>
  );
};

export default signIn;
