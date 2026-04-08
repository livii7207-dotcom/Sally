import React, { useState, useRef, useEffect } from "react";
import {
  ScrollView,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Platform,
  Text,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { ScreenContainer } from "@/components/screen-container";
import { UnicornOrb } from "@/components/unicorn-orb";
import { ChatMessage } from "@/components/chat-message";
import { useColors } from "@/hooks/use-colors";

// Development mode detection
const __DEV__ = process.env.NODE_ENV === "development";

interface Message {
  id: string;
  role: "user" | "agent";
  content: string;
  timestamp: Date;
}

export default function HomeScreen() {
  const colors = useColors();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "agent",
      content: "✨ Hello! I'm your magical unicorn orb assistant. What can I help you with today?",
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [orbState, setOrbState] = useState<"idle" | "thinking" | "happy" | "listening" | "speaking">("idle");
  const scrollViewRef = useRef<ScrollView>(null);
  const flatListRef = useRef<FlatList>(null);

  const scrollToBottom = () => {
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    // Haptic feedback
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setOrbState("thinking");
    setIsLoading(true);

    try {
      // Call the backend LLM API
      const apiUrl = __DEV__ ? "http://127.0.0.1:3000" : "https://api.manus.im";
      const response = await fetch(`${apiUrl}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: inputText,
          conversationHistory: messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();
      const agentMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "agent",
        content: data.response || "I couldn't process that. Try again!",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, agentMessage]);
      setOrbState("happy");

      // Reset to idle after a moment
      setTimeout(() => {
        setOrbState("idle");
      }, 1500);
    } catch (error) {
      console.error("Error:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "agent",
        content: "Oops! Something went wrong. Please try again.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
      setOrbState("idle");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScreenContainer className="bg-background">
      <View className="flex-1 flex-col">
        {/* Unicorn Orb */}
        <View className="py-6 items-center">
          <UnicornOrb state={orbState} size={180} />
        </View>

        {/* Chat Messages */}
        <View className="flex-1 px-4">
          <FlatList
            ref={flatListRef}
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <ChatMessage
                role={item.role}
                content={item.content}
                timestamp={item.timestamp}
              />
            )}
            scrollEnabled={true}
            showsVerticalScrollIndicator={true}
            contentContainerStyle={{ paddingBottom: 16 }}
          />
        </View>

        {/* Input Area */}
        <View className="px-4 pb-4 gap-3">
          {isLoading && (
            <View className="flex-row items-center justify-center py-2">
              <ActivityIndicator color={colors.primary} size="small" />
            </View>
          )}

          <View className="flex-row gap-2 items-end">
            <TextInput
              className="flex-1 bg-surface rounded-full px-4 py-3 text-foreground border border-border"
              placeholder="Ask me anything..."
              placeholderTextColor={colors.muted}
              value={inputText}
              onChangeText={setInputText}
              editable={!isLoading}
              multiline
              maxLength={500}
              returnKeyType="default"
            />

            <TouchableOpacity
              onPress={handleSendMessage}
              disabled={isLoading || !inputText.trim()}
              className={`rounded-full p-3 ${
                isLoading || !inputText.trim()
                  ? "bg-muted opacity-50"
                  : "bg-primary"
              }`}
              style={{
                shadowColor: colors.primary,
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.3,
                shadowRadius: 4,
                elevation: 5,
              }}
            >
              <Ionicons
                name="send"
                size={20}
                color="white"
              />
            </TouchableOpacity>
          </View>

          {/* Character count */}
          <Text className="text-xs text-muted text-right">
            {inputText.length}/500
          </Text>
        </View>
      </View>
    </ScreenContainer>
  );
}
