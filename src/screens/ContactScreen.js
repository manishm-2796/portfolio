import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    ScrollView,
    TextInput,
    TouchableOpacity,
    Linking,
    Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GradientBackground, SectionHeader } from '../components';
import { COLORS, SIZES } from '../constants/theme';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';

const ContactScreen = () => {
    const insets = useSafeAreaInsets();
    const [form, setForm] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const handleInputChange = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = () => {
        if (!form.name || !form.email || !form.message) {
            Alert.alert('Error', 'Please fill in all required fields');
            return;
        }

        const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
            form.subject || 'Portfolio Contact'
        )}&body=${encodeURIComponent(
            `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
        )}`;

        Linking.openURL(mailtoUrl);
    };

    const handleSocialPress = (url) => {
        Linking.openURL(url);
    };

    return (
        <GradientBackground>
            <ScrollView
                style={styles.container}
                contentContainerStyle={[
                    styles.contentContainer,
                    { paddingTop: insets.top + 20 },
                ]}
                showsVerticalScrollIndicator={false}
            >
                <SectionHeader
                    title="Get in Touch"
                    subtitle="Have a project in mind? Let's talk!"
                />

                {/* Contact Info Cards */}
                <View style={styles.contactCards}>
                    <TouchableOpacity
                        style={styles.contactCard}
                        onPress={() => Linking.openURL(`mailto:${PROFILE.email}`)}
                    >
                        <View style={styles.contactIconContainer}>
                            <Ionicons name="mail" size={24} color={COLORS.primary} />
                        </View>
                        <Text style={styles.contactLabel}>Email</Text>
                        <Text style={styles.contactValue}>{PROFILE.email}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.contactCard}
                        onPress={() => Linking.openURL(`tel:${PROFILE.phone}`)}
                    >
                        <View style={styles.contactIconContainer}>
                            <Ionicons name="call" size={24} color={COLORS.accent} />
                        </View>
                        <Text style={styles.contactLabel}>Phone</Text>
                        <Text style={styles.contactValue}>{PROFILE.phone}</Text>
                    </TouchableOpacity>
                </View>

                {/* Location Card */}
                <View style={styles.locationCard}>
                    <Ionicons name="location" size={24} color={COLORS.primary} />
                    <View style={styles.locationInfo}>
                        <Text style={styles.locationLabel}>Location</Text>
                        <Text style={styles.locationValue}>{PROFILE.location}</Text>
                    </View>
                </View>

                {/* Contact Form */}
                <View style={styles.formContainer}>
                    <Text style={styles.formTitle}>Send a Message</Text>

                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Name *</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Your name"
                            placeholderTextColor={COLORS.textMuted}
                            value={form.name}
                            onChangeText={(value) => handleInputChange('name', value)}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Email *</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="your.email@example.com"
                            placeholderTextColor={COLORS.textMuted}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            value={form.email}
                            onChangeText={(value) => handleInputChange('email', value)}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Subject</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="What's this about?"
                            placeholderTextColor={COLORS.textMuted}
                            value={form.subject}
                            onChangeText={(value) => handleInputChange('subject', value)}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Message *</Text>
                        <TextInput
                            style={[styles.input, styles.textArea]}
                            placeholder="Your message..."
                            placeholderTextColor={COLORS.textMuted}
                            multiline
                            numberOfLines={5}
                            textAlignVertical="top"
                            value={form.message}
                            onChangeText={(value) => handleInputChange('message', value)}
                        />
                    </View>

                    <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                        <LinearGradient
                            colors={[COLORS.primary, COLORS.accent]}
                            style={styles.submitGradient}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Ionicons name="send" size={20} color={COLORS.textPrimary} />
                            <Text style={styles.submitText}>Send Message</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>

                {/* Social Links */}
                <View style={styles.socialSection}>
                    <Text style={styles.socialTitle}>Connect with me</Text>
                    <View style={styles.socialContainer}>
                        {SOCIAL_LINKS.map((link) => (
                            <TouchableOpacity
                                key={link.id}
                                style={styles.socialButton}
                                onPress={() => handleSocialPress(link.url)}
                            >
                                <Ionicons name={link.icon} size={24} color={COLORS.textPrimary} />
                                <Text style={styles.socialName}>{link.name}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>
        </GradientBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    contentContainer: {
        padding: SIZES.padding,
    },
    contactCards: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    contactCard: {
        flex: 1,
        backgroundColor: COLORS.backgroundCard,
        borderRadius: SIZES.radius,
        padding: SIZES.padding,
        marginHorizontal: 4,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    contactIconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: COLORS.skillBg,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    contactLabel: {
        fontSize: SIZES.small,
        color: COLORS.textSecondary,
        marginBottom: 4,
    },
    contactValue: {
        fontSize: SIZES.small,
        color: COLORS.textPrimary,
        fontWeight: '500',
        textAlign: 'center',
    },
    locationCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.backgroundCard,
        borderRadius: SIZES.radius,
        padding: SIZES.padding,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    locationInfo: {
        marginLeft: 16,
    },
    locationLabel: {
        fontSize: SIZES.small,
        color: COLORS.textSecondary,
    },
    locationValue: {
        fontSize: SIZES.medium,
        color: COLORS.textPrimary,
        fontWeight: '500',
    },
    formContainer: {
        backgroundColor: COLORS.backgroundCard,
        borderRadius: SIZES.radiusLarge,
        padding: SIZES.padding,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    formTitle: {
        fontSize: SIZES.large,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        marginBottom: 20,
    },
    inputGroup: {
        marginBottom: 16,
    },
    inputLabel: {
        fontSize: SIZES.font,
        color: COLORS.textSecondary,
        marginBottom: 8,
    },
    input: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: SIZES.radius,
        padding: 14,
        fontSize: SIZES.font,
        color: COLORS.textPrimary,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    textArea: {
        height: 120,
        paddingTop: 14,
    },
    submitButton: {
        borderRadius: SIZES.radius,
        overflow: 'hidden',
        marginTop: 8,
    },
    submitGradient: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 16,
    },
    submitText: {
        fontSize: SIZES.medium,
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginLeft: 10,
    },
    socialSection: {
        marginTop: 8,
    },
    socialTitle: {
        fontSize: SIZES.large,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        marginBottom: 16,
        textAlign: 'center',
    },
    socialContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
    },
    socialButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.backgroundCard,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: SIZES.radius,
        marginHorizontal: 6,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    socialName: {
        color: COLORS.textPrimary,
        marginLeft: 8,
        fontSize: SIZES.font,
        fontWeight: '500',
    },
});

export default ContactScreen;
