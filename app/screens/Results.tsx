import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


const Results = () => {
    const router = useRouter();
    const params = useLocalSearchParams();

    const { country, state, city } = params;

    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
        }).start();
    }, []);

    const handleReset = () => {
        router.back();
    };

    const handleBack = () => {
        router.back();
    };

    return (
        <View style={styles.container}>
            <SafeAreaView style={styles.safeArea}>
                {/* Back Button */}
                <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                    <Ionicons name="arrow-back" size={24} color="#374151" />
                </TouchableOpacity>

                <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
                    <View style={styles.card}>
                        {/* Success Icon */}
                        <View style={styles.iconContainer}>
                            <View style={styles.iconCircle}>
                                <Ionicons name="checkmark" size={48} color="#2D5F3F" />
                            </View>
                        </View>

                        {/* Title and Subtitle */}
                        <Text style={styles.title}>All Set!</Text>
                        <Text style={styles.subtitle}>
                            Here's your selected location
                        </Text>

                        {/* Selected Location Display */}
                        <View style={styles.resultContainer}>
                            <View style={styles.resultRow}>
                                <Text style={styles.resultLabel}>Country</Text>
                                <View style={styles.resultValueContainer}>
                                    <Ionicons name="globe" size={18} color="#2D5F3F" />
                                    <Text style={styles.resultValue}>{country}</Text>
                                </View>
                            </View>

                            <View style={styles.resultRow}>
                                <Text style={styles.resultLabel}>State / Province</Text>
                                <View style={styles.resultValueContainer}>
                                    <Ionicons name="map" size={18} color="#2D5F3F" />
                                    <Text style={styles.resultValue}>{state}</Text>
                                </View>
                            </View>

                            <View style={styles.resultRow}>
                                <Text style={styles.resultLabel}>City</Text>
                                <View style={styles.resultValueContainer}>
                                    <Ionicons name="location" size={18} color="#2D5F3F" />
                                    <Text style={styles.resultValue}>{city}</Text>
                                </View>
                            </View>
                        </View>

                        {/* Submit Button */}
                        <TouchableOpacity
                            style={styles.submitButton}
                            onPress={handleReset}
                            activeOpacity={0.85}
                        >
                            <Text style={styles.submitButtonText}>
                                Choose Different Location
                            </Text>
                        </TouchableOpacity>

                        {/* Engaging Tip Card */}
                        <View style={styles.tipCard}>
                            <View style={styles.tipIconContainer}>
                                <Ionicons name="sparkles" size={20} color="#8B5CF6" />
                            </View>
                            <View style={styles.tipTextContainer}>
                                <Text style={styles.tipTitle}>Great Choice!</Text>
                                <Text style={styles.tipText}>
                                    Your location preferences have been saved successfully
                                </Text>
                            </View>
                        </View>
                    </View>
                </Animated.View>
            </SafeAreaView>
        </View>
    );
};

export default Results;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    safeArea: {
        flex: 1,
    },
    backButton: {
        position: 'absolute',
        top: 50,
        left: 20,
        zIndex: 10,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    card: {
        width: '100%',
        maxWidth: 400,
        borderRadius: 40,
        borderColor: 'rgba(0, 0, 0, 0.1)',
        borderWidth: 1,
        padding: 20,
    },
    iconContainer: {
        alignItems: 'center',
        marginBottom: 14,
    },
    iconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#F0FDF4',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#BBF7D0',
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: '#111827',
        textAlign: 'center',
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 14,
        color: '#6B7280',
        textAlign: 'center',
        marginBottom: 20,
    },
    resultContainer: {
        marginBottom: 24,
        gap: 12,
    },
    resultRow: {
        backgroundColor: '#F9FAFB',
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    resultLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#6B7280',
        marginBottom: 8,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    resultValueContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    resultValue: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
    },
    submitButton: {
        height: 56,
        backgroundColor: '#2D5F3F',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    submitButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    tipCard: {
        backgroundColor: '#F3E8FF',
        borderRadius: 12,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        borderWidth: 1,
        borderColor: '#E9D5FF',
    },
    tipIconContainer: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    tipTextContainer: {
        flex: 1,
    },
    tipTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#6B21A8',
        marginBottom: 4,
    },
    tipText: {
        fontSize: 13,
        color: '#7C3AED',
        lineHeight: 18,
    },
});
