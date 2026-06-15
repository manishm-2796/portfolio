import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GradientBackground, SectionHeader, SkillBar } from '../components';
import { COLORS, SIZES } from '../constants/theme';
import { SKILLS } from '../data/portfolio';

const SkillsScreen = () => {
    const insets = useSafeAreaInsets();
    const [selectedCategory, setSelectedCategory] = useState(SKILLS[0]?.id);

    const selectedSkillGroup = SKILLS.find((s) => s.id === selectedCategory);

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
                    title="My Skills"
                    subtitle="Technologies and tools I work with"
                />

                {/* Category Tabs */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.tabsContainer}
                    contentContainerStyle={styles.tabsContent}
                >
                    {SKILLS.map((category) => (
                        <TouchableOpacity
                            key={category.id}
                            style={[
                                styles.tab,
                                selectedCategory === category.id && styles.tabActive,
                            ]}
                            onPress={() => setSelectedCategory(category.id)}
                        >
                            <Text
                                style={[
                                    styles.tabText,
                                    selectedCategory === category.id && styles.tabTextActive,
                                ]}
                            >
                                {category.category}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Skills List */}
                <View style={styles.skillsContainer}>
                    {selectedSkillGroup?.items.map((skill, index) => (
                        <SkillBar
                            key={skill.name}
                            name={skill.name}
                            level={skill.level}
                            delay={index * 100}
                        />
                    ))}
                </View>

                {/* All Skills Overview */}
                <View style={styles.allSkillsContainer}>
                    <Text style={styles.allSkillsTitle}>All Skills Overview</Text>
                    <View style={styles.skillsGrid}>
                        {SKILLS.flatMap((category) =>
                            category.items.map((skill) => (
                                <View key={`${category.id}-${skill.name}`} style={styles.skillBadge}>
                                    <Text style={styles.skillBadgeText}>{skill.name}</Text>
                                </View>
                            ))
                        )}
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
    tabsContainer: {
        marginBottom: 24,
    },
    tabsContent: {
        paddingRight: SIZES.padding,
    },
    tab: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: COLORS.backgroundCard,
        marginRight: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    tabActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    tabText: {
        fontSize: SIZES.font,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    tabTextActive: {
        color: COLORS.textPrimary,
    },
    skillsContainer: {
        backgroundColor: COLORS.backgroundCard,
        borderRadius: SIZES.radiusLarge,
        padding: SIZES.padding,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    allSkillsContainer: {
        marginTop: 8,
    },
    allSkillsTitle: {
        fontSize: SIZES.large,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        marginBottom: 16,
    },
    skillsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    skillBadge: {
        backgroundColor: COLORS.skillBg,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 16,
        marginRight: 10,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: COLORS.primary + '30',
    },
    skillBadgeText: {
        color: COLORS.primaryLight,
        fontSize: SIZES.small,
        fontWeight: '500',
    },
});

export default SkillsScreen;
