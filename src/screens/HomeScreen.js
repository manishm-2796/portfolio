import React from 'react';
import {
    StyleSheet,
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    Linking,
    Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GradientBackground } from '../components';
import { COLORS, SIZES } from '../constants/theme';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';

const HomeScreen = ({ navigation }) => {
    const insets = useSafeAreaInsets();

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
                {/* Header with Avatar */}
                <View style={styles.header}>
                    {/* Avatar Placeholder */}
                    <LinearGradient
                        colors={[COLORS.primary, COLORS.accent]}
                        style={styles.avatarContainer}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <View style={styles.avatar}>
                            {PROFILE.avatar ? (
                                <Image source={PROFILE.avatar} style={styles.profileImage} />
                            ) : (
                                <Ionicons name="person" size={60} color={COLORS.textPrimary} />
                            )}
                        </View>
                    </LinearGradient>

                    {/* Name and Title */}
                    <Text style={styles.name}>{PROFILE.name}</Text>
                    <LinearGradient
                        colors={[COLORS.primary, COLORS.accent]}
                        style={styles.titleBadge}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                    >
                        <Text style={styles.title}>{PROFILE.title}</Text>
                    </LinearGradient>
                    <Text style={styles.tagline}>{PROFILE.tagline}</Text>
                </View>

                {/* Social Links */}
                <View style={styles.socialContainer}>
                    {SOCIAL_LINKS.map((link) => (
                        <TouchableOpacity
                            key={link.id}
                            style={styles.socialButton}
                            onPress={() => handleSocialPress(link.url)}
                        >
                            <Ionicons name={link.icon} size={24} color={COLORS.textPrimary} />
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Bio Card */}
                <View style={styles.bioCard}>
                    <View style={styles.bioHeader}>
                        <Ionicons name="information-circle" size={24} color={COLORS.primary} />
                        <Text style={styles.bioTitle}>About Me</Text>
                    </View>
                    <Text style={styles.bioText}>{PROFILE.bio}</Text>
                </View>

                {/* Quick Stats */}
                <View style={styles.statsContainer}>
                    <View style={styles.statCard}>
                        <LinearGradient
                            colors={[COLORS.primary + '30', COLORS.primary + '10']}
                            style={styles.statGradient}
                        >
                            <Text style={styles.statNumber}>2+</Text>
                            <Text style={styles.statLabel}>Years Exp</Text>
                        </LinearGradient>
                    </View>
                    <View style={styles.statCard}>
                        <LinearGradient
                            colors={[COLORS.accent + '30', COLORS.accent + '10']}
                            style={styles.statGradient}
                        >
                            <Text style={styles.statNumber}>3</Text>
                            <Text style={styles.statLabel}>Projects</Text>
                        </LinearGradient>
                    </View>
                    <View style={styles.statCard}>
                        <LinearGradient
                            colors={[COLORS.success + '30', COLORS.success + '10']}
                            style={styles.statGradient}
                        >
                            <Text style={styles.statNumber}>5</Text>
                            <Text style={styles.statLabel}>Skills</Text>
                        </LinearGradient>
                    </View>
                </View>

                {/* Contact Info */}
                <View style={styles.contactCard}>
                    <Text style={styles.contactTitle}>Get in Touch</Text>
                    <View style={styles.contactItem}>
                        <Ionicons name="location-outline" size={20} color={COLORS.primary} />
                        <Text style={styles.contactText}>{PROFILE.location}</Text>
                    </View>
                    <View style={styles.contactItem}>
                        <Ionicons name="mail-outline" size={20} color={COLORS.primary} />
                        <Text style={styles.contactText}>{PROFILE.email}</Text>
                    </View>
                    <View style={styles.contactItem}>
                        <Ionicons name="call-outline" size={20} color={COLORS.primary} />
                        <Text style={styles.contactText}>{PROFILE.phone}</Text>
                    </View>
                </View>

                {/* CTA Button */}
                <TouchableOpacity
                    style={styles.ctaButton}
                    onPress={() => Linking.openURL(`mailto:${PROFILE.email}`)}
                >
                    <LinearGradient
                        colors={[COLORS.primary, COLORS.accent]}
                        style={styles.ctaGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                    >
                        <Ionicons name="paper-plane" size={20} color={COLORS.textPrimary} />
                        <Text style={styles.ctaText}>Send me a message</Text>
                    </LinearGradient>
                </TouchableOpacity>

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
    header: {
        alignItems: 'center',
        marginBottom: 24,
    },
    avatarContainer: {
        width: 130,
        height: 130,
        borderRadius: 65,
        padding: 4,
        marginBottom: 20,
    },
    avatar: {
        flex: 1,
        width: '100%',
        height: '100%',
        backgroundColor: COLORS.backgroundCard,
        borderRadius: 63,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    profileImage: {
        width: '100%',
        height: '100%',
        borderRadius: 63,
        resizeMode: 'cover',
    },
    name: {
        fontSize: SIZES.xxxlarge,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        marginBottom: 12,
    },
    titleBadge: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
        marginBottom: 12,
    },
    title: {
        fontSize: SIZES.medium,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    tagline: {
        fontSize: SIZES.font,
        color: COLORS.textSecondary,
        textAlign: 'center',
    },
    socialContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 24,
    },
    socialButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: COLORS.backgroundCard,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 8,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    bioCard: {
        backgroundColor: COLORS.backgroundCard,
        borderRadius: SIZES.radiusLarge,
        padding: SIZES.padding,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    bioHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    bioTitle: {
        fontSize: SIZES.large,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        marginLeft: 10,
    },
    bioText: {
        fontSize: SIZES.font,
        color: COLORS.textSecondary,
        lineHeight: 24,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    statCard: {
        flex: 1,
        marginHorizontal: 4,
        borderRadius: SIZES.radius,
        overflow: 'hidden',
    },
    statGradient: {
        padding: SIZES.padding,
        alignItems: 'center',
    },
    statNumber: {
        fontSize: SIZES.xxlarge,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
    },
    statLabel: {
        fontSize: SIZES.small,
        color: COLORS.textSecondary,
        marginTop: 4,
    },
    contactCard: {
        backgroundColor: COLORS.backgroundCard,
        borderRadius: SIZES.radiusLarge,
        padding: SIZES.padding,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    contactTitle: {
        fontSize: SIZES.large,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        marginBottom: 16,
    },
    contactItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    contactText: {
        fontSize: SIZES.font,
        color: COLORS.textSecondary,
        marginLeft: 12,
    },
    ctaButton: {
        borderRadius: SIZES.radius,
        overflow: 'hidden',
    },
    ctaGradient: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 16,
    },
    ctaText: {
        fontSize: SIZES.medium,
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginLeft: 10,
    },
});

export default HomeScreen;
