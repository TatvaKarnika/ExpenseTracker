import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import styles from "../styles/addExpenseScreen";

export default function AddExpenseScreen() {
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");

    const handleSave = () => {
        console.log("Expense saved:", { title, amount });
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Expense Title</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter title"
                value={title}
                onChangeText={setTitle}
            />

            <Text style={styles.label}>Amount</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter amount"
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
            />  

            <Button title="Save Expense" onPress={handleSave} />
        </View>
    );
}