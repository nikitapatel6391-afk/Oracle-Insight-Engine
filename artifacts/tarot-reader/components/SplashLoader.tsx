import React, { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  Easing,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Colors from "@/constants/colors";

const { width } = Dimensions.get("window");

interface Props {
  onDone: () => void;
}

export function SplashLoader({ onDone }: Props) {
  const symbolScale = useRef(new Animated.Value(0.7)).current;
  const symbolOpacity = useRef(new Animated.Value(0)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleY = useRef(new Animated.Value(12)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const dotsOpacity = useRef(new Animated.Value(0)).current;
  const containerOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      // Phase 1: symbol appears
      Animated.parallel([
        Animated.spring(symbolScale, {
          toValue: 1,
          tension: 60,
          friction: 7,
          useNativeDriver: true,
        }),
        Animated.timing(symbolOpacity, {
          toValue: 1,
          duration: 500,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
      // Phase 2: title slides up
      Animated.delay(100),
      Animated.parallel([
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 450,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(titleY, {
          toValue: 0,
          duration: 450,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
      // Phase 3: tagline + dots
      Animated.delay(150),
      Animated.parallel([
        Animated.timing(taglineOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(dotsOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
      // Hold
      Animated.delay(1000),
      // Phase 4: fade out everything
      Animated.timing(containerOpacity, {
        toValue: 0,
        duration: 500,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start(() => {
      onDone();
    });
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: containerOpacity }]}>
      {/* Background glow */}
      <View style={styles.glow} />

      {/* Symbol */}
      <Animated.View
        style={[
          styles.symbolWrapper,
          { opacity: symbolOpacity, transform: [{ scale: symbolScale }] },
        ]}
      >
        <View style={styles.symbolOuter}>
          <View style={styles.symbolInner}>
            <Text style={styles.symbolText}>☽ ◈ ☾</Text>
          </View>
        </View>
        <View style={styles.symbolRing} />
      </Animated.View>

      {/* Title */}
      <Animated.View
        style={[
          styles.titleBlock,
          { opacity: titleOpacity, transform: [{ translateY: titleY }] },
        ]}
      >
        <Text style={styles.appName}>Arcana</Text>
        <View style={styles.titleDivider} />
        <Text style={styles.appSubtitle}>SHADOW & ARCHETYPE ORACLE CARDS</Text>
      </Animated.View>

      {/* Tagline */}
      <Animated.Text style={[styles.tagline, { opacity: taglineOpacity }]}>
        Your guide through shadow, archetype & transformation
      </Animated.Text>

      {/* Loading dots */}
      <Animated.View style={[styles.dotsRow, { opacity: dotsOpacity }]}>
        <PulseDot delay={0} />
        <PulseDot delay={200} />
        <PulseDot delay={400} />
      </Animated.View>

      {/* Star field */}
      <View style={styles.stars} pointerEvents="none">
        {STAR_POSITIONS.map((s, i) => (
          <View
            key={i}
            style={[styles.star, { top: s.top, left: s.left, opacity: s.opacity, width: s.size, height: s.size, borderRadius: s.size }]}
          />
        ))}
      </View>
    </Animated.View>
  );
}

function PulseDot({ delay }: { delay: number }) {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.3, duration: 500, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, []);

  return <Animated.View style={[styles.dot, { opacity }]} />;
}

const STAR_POSITIONS = Array.from({ length: 40 }, (_, i) => ({
  top: `${Math.random() * 100}%` as any,
  left: `${Math.random() * 100}%` as any,
  opacity: Math.random() * 0.4 + 0.1,
  size: Math.random() * 2 + 1,
}));

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.deepIndigo,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    gap: 20,
  },
  glow: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: Colors.gold,
    opacity: 0.04,
    top: "50%",
    left: "50%",
    transform: [{ translateX: -160 }, { translateY: -260 }],
  },
  stars: {
    ...StyleSheet.absoluteFillObject,
    pointerEvents: "none",
  },
  star: {
    position: "absolute",
    backgroundColor: Colors.gold,
  },
  symbolWrapper: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  symbolOuter: {
    width: 100,
    height: 100,
    borderRadius: 30,
    backgroundColor: Colors.gold + "12",
    borderWidth: 1,
    borderColor: Colors.gold + "35",
    alignItems: "center",
    justifyContent: "center",
  },
  symbolInner: {
    alignItems: "center",
    justifyContent: "center",
  },
  symbolText: {
    fontSize: 26,
    color: Colors.gold,
    letterSpacing: 4,
  },
  symbolRing: {
    position: "absolute",
    width: 118,
    height: 118,
    borderRadius: 36,
    borderWidth: 1,
    borderColor: Colors.gold + "20",
  },
  titleBlock: {
    alignItems: "center",
    gap: 6,
  },
  appName: {
    fontSize: 42,
    fontWeight: "700",
    color: Colors.white,
    letterSpacing: 2,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  titleDivider: {
    width: 40,
    height: 1,
    backgroundColor: Colors.gold + "60",
  },
  appSubtitle: {
    fontSize: 11,
    fontWeight: "700",
    color: Colors.gold,
    letterSpacing: 3.5,
  },
  tagline: {
    fontSize: 14,
    color: Colors.mutedText,
    textAlign: "center",
    paddingHorizontal: 40,
    lineHeight: 22,
    letterSpacing: 0.3,
  },
  dotsRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 20,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.gold,
  },
});
