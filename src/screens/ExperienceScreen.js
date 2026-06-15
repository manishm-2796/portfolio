import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GradientBackground, SectionHeader, TimelineItem } from '../components';
import { COLORS, SIZES } from '../constants/theme';
import { EXPERIENCE, EDUCATION, CERTIFICATIONS } from '../data/portfolio';

const ExperienceScreen = () => {
    const insets = useSafeAreaInsets();
    const [activeTab, setActiveTab] = useState('experience');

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
                {/* Tabs */}
                <View style={styles.tabsContainer}>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'experience' && styles.tabActive]}
                        onPress={() => setActiveTab('experience')}
                    >
                        <Text
                            style={[
                                styles.tabText,
                                activeTab === 'experience' && styles.tabTextActive,
                            ]}
                        >
                            Experience
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'education' && styles.tabActive]}
                        onPress={() => setActiveTab('education')}
                    >
                        <Text
                            style={[
                                styles.tabText,
                                activeTab === 'education' && styles.tabTextActive,
                            ]}
                        >
                            Education
                        </Text>
                    </TouchableOpacity>
                </View>

                {activeTab === 'experience' && (
                    <>
                        <SectionHeader
                            title="Work Experience"
                            subtitle="My professional journey and career highlights"
                        />
                        <View style={styles.timelineContainer}>
                            {EXPERIENCE.map((item, index) => (
                                <TimelineItem
                                    key={item.id}
                                    item={item}
                                    type="experience"
                                    isLast={index === EXPERIENCE.length - 1}
                                />
                            ))}
                        </View>
                    </>
                )}

                {activeTab === 'education' && (
                    <>
                        <SectionHeader
                            title="Education"
                            subtitle="Academic background and qualifications"
                        />
                        <View style={styles.timelineContainer}>
                            {EDUCATION.map((item, index) => (
                                <TimelineItem
                                    key={item.id}
                                    item={item}
                                    type="education"
                                    isLast={index === EDUCATION.length - 1}
                                />
                            ))}
                        </View>

                        {/* Certifications */}
                        <View style={styles.certificationsSection}>
                            <Text style={styles.certificationsTitle}>Certifications</Text>
                            {CERTIFICATIONS.map((cert) => (
                                <View key={cert.id} style={styles.certCard}>
                                    <View style={styles.certHeader}>
                                        <Text style={styles.certName}>{cert.name}</Text>
                                        <Text style={styles.certDate}>{cert.date}</Text>
                                    </View>
                                    <Text style={styles.certIssuer}>{cert.issuer}</Text>
                                </View>
                            ))}
                        </View>
                    </>
                )}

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
    tabsContainer: {
        flexDirection: 'row',
        marginBottom: 24,
        backgroundColor: COLORS.backgroundCard,
        borderRadius: SIZES.radius,
        padding: 4,
    },
    tab: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: SIZES.radius - 4,
        alignItems: 'center',
    },
    tabActive: {
        backgroundColor: COLORS.primary,
    },
    tabText: {
        fontSize: SIZES.font,
        color: COLORS.textSecondary,
        fontWeight: '600',
    },
    tabTextActive: {
        color: COLORS.textPrimary,
    },
    timelineContainer: {
        marginTop: 8,
    },
    certificationsSection: {
        marginTop: 32,
    },
    certificationsTitle: {
        fontSize: SIZES.large,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        marginBottom: 16,
    },
    certCard: {
        backgroundColor: COLORS.backgroundCard,
        borderRadius: SIZES.radius,
        padding: SIZES.padding,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    certHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    certName: {
        fontSize: SIZES.medium,
        fontWeight: '600',
        color: COLORS.textPrimary,
        flex: 1,
    },
    certDate: {
        fontSize: SIZES.small,
        color: COLORS.accent,
        fontWeight: '500',
    },
    certIssuer: {
        fontSize: SIZES.font,
        color: COLORS.textSecondary,
    },
});

export default ExperienceScreen;
