import React, { useEffect } from "react";
import { View, Text } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
  Extrapolate,
  withSequence,
  Easing,
} from "react-native-reanimated";

interface UnicornOrbProps {
  state?: "idle" | "thinking" | "happy" | "listening" | "speaking";
  size?: number;
}

export function UnicornOrb({ state = "idle", size = 200 }: UnicornOrbProps) {
  const floatAnimation = useSharedValue(0);
  const rotateAnimation = useSharedValue(0);
  const pulseAnimation = useSharedValue(0);
  const sparkleAnimation = useSharedValue(0);
  const bounceAnimation = useSharedValue(0);
  const waveAnimation = useSharedValue(0);

  useEffect(() => {
    // Floating animation (continuous)
    floatAnimation.value = withRepeat(
      withTiming(1, { duration: 3000, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );

    // Rotation animation (continuous)
    rotateAnimation.value = withRepeat(
      withTiming(1, { duration: 8000, easing: Easing.linear }),
      -1,
      false
    );

    // Sparkle animation (continuous)
    sparkleAnimation.value = withRepeat(
      withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.quad) }),
      -1,
      true
    );

    // State-specific animations
    if (state === "thinking") {
      pulseAnimation.value = withRepeat(
        withTiming(1, { duration: 600, easing: Easing.inOut(Easing.quad) }),
        -1,
        true
      );
    } else if (state === "happy") {
      bounceAnimation.value = withSequence(
        withTiming(1, { duration: 300, easing: Easing.out(Easing.quad) }),
        withTiming(0, { duration: 300, easing: Easing.out(Easing.quad) })
      );
    } else if (state === "listening") {
      waveAnimation.value = withRepeat(
        withTiming(1, { duration: 800, easing: Easing.inOut(Easing.sin) }),
        -1,
        true
      );
    }
  }, [state]);

  const floatStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      floatAnimation.value,
      [0, 1],
      [0, -15],
      Extrapolate.CLAMP
    );
    return {
      transform: [{ translateY }],
    };
  });

  const rotateStyle = useAnimatedStyle(() => {
    const rotation = interpolate(
      rotateAnimation.value,
      [0, 1],
      [0, 360],
      Extrapolate.CLAMP
    );
    return {
      transform: [{ rotate: `${rotation}deg` }],
    };
  });

  const pulseStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      pulseAnimation.value,
      [0, 1],
      [1, 1.1],
      Extrapolate.CLAMP
    );
    const opacity = interpolate(
      pulseAnimation.value,
      [0, 1],
      [1, 0.7],
      Extrapolate.CLAMP
    );
    return {
      transform: [{ scale }],
      opacity,
    };
  });

  const sparkleStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      sparkleAnimation.value,
      [0, 0.5, 1],
      [0.3, 1, 0.3],
      Extrapolate.CLAMP
    );
    return {
      opacity,
    };
  });

  const bounceStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      bounceAnimation.value,
      [0, 1],
      [0, -30],
      Extrapolate.CLAMP
    );
    return {
      transform: [{ translateY }],
    };
  });

  const waveStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      waveAnimation.value,
      [0, 1],
      [1, 1.15],
      Extrapolate.CLAMP
    );
    return {
      transform: [{ scale }],
    };
  });

  const sparkles = [0, 1, 2, 3, 4, 5].map((i) => {
    const angle = (i / 6) * Math.PI * 2;
    const x = Math.cos(angle) * (size * 0.65);
    const y = Math.sin(angle) * (size * 0.65);
    return { i, x, y };
  });

  return (
    <View className="items-center justify-center">
      <Animated.View
        style={[
          floatStyle,
          state === "happy" ? bounceStyle : {},
          state === "listening" ? waveStyle : {},
        ]}
      >
        <Animated.View style={[rotateStyle]}>
          {/* Main Orb */}
          <View
            className="rounded-full items-center justify-center"
            style={{
              width: size,
              height: size,
              backgroundColor: "#8B5CF6",
              shadowColor: "#EC4899",
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.6,
              shadowRadius: 20,
              elevation: 15,
            }}
          >
            {/* Inner gradient effect */}
            <View
              className="rounded-full absolute"
              style={{
                width: size * 0.9,
                height: size * 0.9,
                backgroundColor: "#A78BFA",
                opacity: 0.4,
              }}
            />

            {/* Unicorn Horn */}
            <View
              className="absolute"
              style={{
                top: -15,
                width: 0,
                height: 0,
                borderLeftWidth: 8,
                borderRightWidth: 8,
                borderBottomWidth: 20,
                borderLeftColor: "transparent",
                borderRightColor: "transparent",
                borderBottomColor: "#FCD34D",
              }}
            />

            {/* Eyes */}
            <View className="flex-row gap-8 absolute" style={{ top: size * 0.25 }}>
              <View
                className="rounded-full bg-white"
                style={{ width: 12, height: 12 }}
              >
                <View
                  className="rounded-full bg-black absolute"
                  style={{ width: 6, height: 6, top: 3, left: 3 }}
                />
              </View>
              <View
                className="rounded-full bg-white"
                style={{ width: 12, height: 12 }}
              >
                <View
                  className="rounded-full bg-black absolute"
                  style={{ width: 6, height: 6, top: 3, left: 3 }}
                />
              </View>
            </View>

            {/* Mouth */}
            <View
              className="absolute"
              style={{
                top: size * 0.55,
                width: 20,
                height: 10,
                borderBottomWidth: 2,
                borderBottomColor: "#EC4899",
                borderRadius: 10,
              }}
            />

            {/* Sparkles around orb */}
            <Animated.View style={[sparkleStyle]}>
              {sparkles.map(({ i, x, y }) => (
                <View
                  key={i}
                  className="absolute rounded-full bg-cyan-400"
                  style={{
                    width: 6,
                    height: 6,
                    left: size / 2 + x - 3,
                    top: size / 2 + y - 3,
                    opacity: 0.8,
                  }}
                />
              ))}
            </Animated.View>
          </View>

          {/* Pulse effect for thinking state */}
          {state === "thinking" && (
            <Animated.View
              style={[
                pulseStyle,
                {
                  position: "absolute",
                  width: size,
                  height: size,
                  borderRadius: size / 2,
                  borderWidth: 2,
                  borderColor: "#06B6D4",
                },
              ]}
            />
          )}
        </Animated.View>
      </Animated.View>

      {/* State label for debugging */}
      <Text className="mt-6 text-sm font-semibold text-primary capitalize">
        {state}
      </Text>
    </View>
  );
}
