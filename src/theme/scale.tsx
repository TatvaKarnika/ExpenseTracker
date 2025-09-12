import { Dimensions } from "react-native";

const { width } = Dimensions.get("window");

// Scales size for both iOS and Android based on device width
export function scale(size: number): number {
    const baseWidth = 375; // iPhone 6/7/8 width
    return Math.round((width / baseWidth) * size);
}
