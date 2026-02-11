import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Animated, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Dropdown from '../../components/Dropdown';
import {
    City,
    Country as CountryType,
    getCitiesByState,
    getCountries,
    getStatesByCountry,
    State,
} from '../../services/api';

const Country = () => {
    const router = useRouter();

    const [countries, setCountries] = useState<CountryType[]>([]);
    const [states, setStates] = useState<State[]>([]);
    const [cities, setCities] = useState<City[]>([]);

    const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
    const [selectedCountryIso2, setSelectedCountryIso2] = useState<string | null>(null);
    const [selectedState, setSelectedState] = useState<string | null>(null);
    const [selectedStateIso2, setSelectedStateIso2] = useState<string | null>(null);
    const [selectedCity, setSelectedCity] = useState<string | null>(null);

    const [loadingCountries, setLoadingCountries] = useState(true);
    const [loadingStates, setLoadingStates] = useState(false);
    const [loadingCities, setLoadingCities] = useState(false);

    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        loadCountries();
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
        }).start();
    }, []);

    const loadCountries = async () => {
        try {
            setLoadingCountries(true);
            const data = await getCountries();
            setCountries(data);
        } catch (error) {
            Alert.alert('Error', 'Failed to load countries. Please try again.');
        } finally {
            setLoadingCountries(false);
        }
    };

    const handleCountrySelect = async (item: any) => {
        const country = countries.find(c => c.iso2 === item.id);
        if (!country) return;

        setSelectedCountry(country.name);
        setSelectedCountryIso2(country.iso2);
        setSelectedState(null);
        setSelectedStateIso2(null);
        setSelectedCity(null);
        setStates([]);
        setCities([]);

        try {
            setLoadingStates(true);
            const statesData = await getStatesByCountry(country.iso2);
            setStates(statesData);
        } catch (error) {
            Alert.alert('Error', 'Failed to load states. Please try again.');
        } finally {
            setLoadingStates(false);
        }
    };

    const handleStateSelect = async (item: any) => {
        const state = states.find(s => s.iso2 === item.id);
        if (!state) return;

        setSelectedState(state.name);
        setSelectedStateIso2(state.iso2);
        setSelectedCity(null);
        setCities([]);

        if (!selectedCountryIso2) return;

        try {
            setLoadingCities(true);
            const citiesData = await getCitiesByState(selectedCountryIso2, state.iso2);
            setCities(citiesData);
        } catch (error) {
            Alert.alert('Error', 'Failed to load cities. Please try again.');
        } finally {
            setLoadingCities(false);
        }
    };

    const handleCitySelect = (item: any) => {
        setSelectedCity(item.name);
    };

    const handleSubmit = () => {
        if (!selectedCountry || !selectedState || !selectedCity) {
            Alert.alert('Incomplete Selection', 'Please select Country, State, and City');
            return;
        }

        router.push({
            pathname: '/screens/Results',
            params: {
                country: selectedCountry,
                state: selectedState,
                city: selectedCity,
            },
        });
    };

    const isFormComplete = selectedCountry && selectedState && selectedCity;

    return (
        <View style={styles.container}>
            <SafeAreaView style={styles.safeArea}>
                <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
                    <View style={styles.card}>
                        <View style={styles.iconContainer}>
                            <View style={styles.iconCircle}>
                                <Image source={require('../../assets/images/location.png')} style={styles.icon} />
                            </View>
                        </View>

                        <Text style={styles.title}>Where are you from?</Text>
                        <Text style={styles.subtitle}>
                            Help us personalize your experience by selecting your location
                        </Text>

                        <View style={styles.dropdownContainer}>
                            {loadingCountries ? (
                                <View style={styles.loadingBox}>
                                    <ActivityIndicator size="small" color="#6B7280" />
                                </View>
                            ) : (
                                <Dropdown
                                    placeholder="Select Country"
                                    items={countries.map(c => ({ id: c.iso2, name: c.name }))}
                                    selectedValue={selectedCountryIso2}
                                    onSelect={handleCountrySelect}
                                />
                            )}
                        </View>

                        <View style={styles.dropdownContainer}>
                            {loadingStates ? (
                                <View style={styles.loadingBox}>
                                    <ActivityIndicator size="small" color="#6B7280" />
                                </View>
                            ) : (
                                <Dropdown
                                    placeholder="Select State"
                                    items={states.map(s => ({ id: s.iso2, name: s.name }))}
                                    selectedValue={selectedStateIso2}
                                    onSelect={handleStateSelect}
                                    disabled={!selectedCountry}
                                />
                            )}
                        </View>

                        <View style={styles.dropdownContainer}>
                            {loadingCities ? (
                                <View style={styles.loadingBox}>
                                    <ActivityIndicator size="small" color="#6B7280" />
                                </View>
                            ) : (
                                <Dropdown
                                    placeholder="Select City"
                                    items={cities.map((c, idx) => ({ id: `${idx}`, name: c.name }))}
                                    selectedValue={cities.findIndex(c => c.name === selectedCity).toString()}
                                    onSelect={handleCitySelect}
                                    disabled={!selectedState}
                                />
                            )}
                        </View>

                        <TouchableOpacity
                            style={[
                                styles.submitButton,
                                !isFormComplete && styles.submitButtonDisabled,
                            ]}
                            onPress={handleSubmit}
                            disabled={!isFormComplete}
                            activeOpacity={0.85}
                        >
                            <Text style={[
                                styles.submitButtonText,
                                !isFormComplete && styles.submitButtonTextDisabled
                            ]}>
                                Continue
                            </Text>
                        </TouchableOpacity>

                        <View style={styles.tipCard}>
                            <View style={styles.tipIconContainer}>
                                <Ionicons name="bulb" size={20} color="#F59E0B" />
                            </View>
                            <View style={styles.tipTextContainer}>
                                <Text style={styles.tipTitle}>Pro Tip!</Text>
                                <Text style={styles.tipText}>
                                    Your location helps us show relevant content and services
                                </Text>
                            </View>
                        </View>
                    </View>
                </Animated.View>
            </SafeAreaView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    safeArea: {
        flex: 1,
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
        marginBottom: 24,
    },
    icon: {
        width: 60,
        height: 60,
    },
    iconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#F9FAFB',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#E5E7EB',
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#111827',
        textAlign: 'center',
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 14,
        color: '#6B7280',
        textAlign: 'center',
        lineHeight: 20,
        marginBottom: 32,
    },
    dropdownContainer: {
        marginBottom: 24,
    },
    loadingBox: {
        height: 56,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    submitButton: {
        height: 56,
        backgroundColor: '#2D5F3F',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    submitButtonDisabled: {
        backgroundColor: '#E5E7EB',
    },
    submitButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    submitButtonTextDisabled: {
        color: '#9CA3AF',
    },
    tipCard: {
        backgroundColor: '#FEF3C7',
        borderRadius: 12,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        borderWidth: 1,
        borderColor: '#FDE68A',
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
        color: '#92400E',
        marginBottom: 4,
    },
    tipText: {
        fontSize: 13,
        color: '#78350F',
        lineHeight: 18,
    },
});

export default Country;