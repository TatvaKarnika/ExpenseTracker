import { StyleSheet } from "react-native";
import { scale } from "../theme/scale.tsx";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: scale(20)
    },
    label: {
        fontSize: scale(16),
        marginTop: scale(10)
    },
    input: {
        borderWidth: scale(1),
        borderColor: "#ccc",
        borderRadius: scale(8),
        padding: scale(10),
        marginTop: scale(5),
        marginBottom: scale(10)
    }
});
export default styles;