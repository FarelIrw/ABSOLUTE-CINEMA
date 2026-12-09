import { useFocusEffect } from "expo-router";
import { Accelerometer } from "expo-sensors";
import { useCallback, useRef } from "react";

const SHAKE_THRESHOLD = 1.8; // satuan g; HP diam ≈ 1
const COOLDOWN_MS = 1200;    // cegah terpicu berkali-kali

export function useShake(onShake: () => void) {
  const lastShake = useRef(0);

  // useFocusEffect: sensor hanya aktif saat tab ini terbuka
  useFocusEffect(
    useCallback(() => {
      Accelerometer.setUpdateInterval(100);
      const subscription = Accelerometer.addListener(({ x, y, z }) => {
        const force = Math.sqrt(x * x + y * y + z * z);
        const now = Date.now();
        if (force > SHAKE_THRESHOLD && now - lastShake.current > COOLDOWN_MS) {
          lastShake.current = now;
          onShake();
        }
      });
      return () => subscription.remove();
    }, [onShake])
  );
}