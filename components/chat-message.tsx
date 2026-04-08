import React from "react";
import { View, Text } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

interface ChatMessageProps {
  role: "user" | "agent";
  content: string;
  timestamp?: Date;
}

export function ChatMessage({ role, content, timestamp }: ChatMessageProps) {
  const isUser = role === "user";
  const timeString = timestamp
    ? timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "";

  return (
    <Animated.View
      entering={FadeInDown.springify()}
      className={`flex-row mb-3 ${isUser ? "justify-end" : "justify-start"}`}
    >
      <View
        className={`max-w-xs rounded-2xl px-4 py-3 ${
          isUser
            ? "bg-primary rounded-br-none"
            : "bg-surface rounded-bl-none border border-border"
        }`}
      >
        <Text
          className={`text-base leading-relaxed ${
            isUser ? "text-white" : "text-foreground"
          }`}
        >
          {content}
        </Text>
        {timeString && (
          <Text
            className={`text-xs mt-1 ${
              isUser ? "text-white opacity-70" : "text-muted"
            }`}
          >
            {timeString}
          </Text>
        )}
      </View>
    </Animated.View>
  );
}
