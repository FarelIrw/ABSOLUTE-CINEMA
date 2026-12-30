import { ReactNode, useMemo, useState } from "react";
import { Animated, PanResponder, useWindowDimensions } from "react-native";

// Geser ke kiri/kanan untuk menghapus, seperti notifikasi HP
export default function SwipeToDismiss({
  children,
  onDismiss,
}: {
  children: ReactNode;
  onDismiss: () => void;
}) {
  const { width } = useWindowDimensions();
  const [x] = useState(() => new Animated.Value(0));

  const responder = useMemo(() => {
    const reset = () => Animated.spring(x, { toValue: 0, useNativeDriver: true }).start();

    return PanResponder.create({
      // Ambil gestur hanya jika jelas mendatar, supaya ketuk dan gulir tetap jalan
      onMoveShouldSetPanResponderCapture: (_, g) =>
        Math.abs(g.dx) > 10 && Math.abs(g.dx) > Math.abs(g.dy) * 2,
      onPanResponderTerminationRequest: () => false,
      onPanResponderMove: (_, g) => x.setValue(g.dx),
      onPanResponderRelease: (_, g) => {
        // Hapus jika digeser cukup jauh, atau disentak cepat searah geseran
        const far = Math.abs(g.dx) > width * 0.35;
        const flick = Math.abs(g.vx) > 0.8 && g.vx * g.dx > 0;
        if (!far && !flick) return reset();
        Animated.timing(x, {
          toValue: Math.sign(g.dx) * width,
          duration: 180,
          useNativeDriver: true,
        }).start(() => onDismiss());
      },
      onPanResponderTerminate: reset,
    });
  }, [x, width, onDismiss]);

  const opacity = x.interpolate({
    inputRange: [-width, 0, width],
    outputRange: [0, 1, 0],
  });

  return (
    <Animated.View {...responder.panHandlers} style={{ opacity, transform: [{ translateX: x }] }}>
      {children}
    </Animated.View>
  );
}
