import { StyleSheet } from "react-native";
import { scale } from "../theme/scale";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    title: {
        fontSize: scale(24),
        fontWeight: "bold",
        marginBottom: scale(20),
    },
});

export default styles;
