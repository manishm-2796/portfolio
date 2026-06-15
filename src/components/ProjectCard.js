import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const ProjectCard = ({ project }) => {
    const handleLinkPress = (url) => {
        if (url) {
            Linking.openURL(url);
        }
    };

    return (
        <View style={styles.container}>
            {/* Project Image Placeholder */}
            <LinearGradient
                colors={[COLORS.primary + '40', COLORS.accent + '40']}
                style={styles.imagePlaceholder}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                <Ionicons name="code-slash" size={40} color={COLORS.primary} />
            </LinearGradient>

            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>{project.title}</Text>
                    {project.featured && (
                        <View style={styles.featuredBadge}>
                            <Text style={styles.featuredText}>Featured</Text>
                        </View>
                    )}
                </View>

                <Text style={styles.description} numberOfLines={3}>
                    {project.description}
                </Text>

                <View style={styles.technologies}>
                    {project.technologies.map((tech, index) => (
                        <View key={index} style={styles.techBadge}>
                            <Text style={styles.techText}>{tech}</Text>
                        </View>
                    ))}
                </View>

                <View style={styles.links}>
                    {project.github && (
                        <TouchableOpacity
                            style={styles.linkButton}
                            onPress={() => handleLinkPress(project.github)}
                        >
                            <Ionicons name="logo-github" size={20} color={COLORS.textPrimary} />
                            <Text style={styles.linkText}>Code</Text>
                        </TouchableOpacity>
                    )}
                    {project.demo && (
                        <TouchableOpacity
                            style={[styles.linkButton, styles.demoButton]}
                            onPress={() => handleLinkPress(project.demo)}
                        >
                            <Ionicons name="open-outline" size={20} color={COLORS.textPrimary} />
                            <Text style={styles.linkText}>Demo</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.backgroundCard,
        borderRadius: SIZES.radiusLarge,
        overflow: 'hidden',
        marginBottom: SIZES.margin,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        ...SHADOWS.medium,
    },
    imagePlaceholder: {
        height: 120,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        padding: SIZES.padding,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    title: {
        fontSize: SIZES.large,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        flex: 1,
    },
    featuredBadge: {
        backgroundColor: COLORS.primary + '30',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    featuredText: {
        color: COLORS.primary,
        fontSize: SIZES.small,
        fontWeight: '600',
    },
    description: {
        fontSize: SIZES.font,
        color: COLORS.textSecondary,
        lineHeight: 22,
        marginBottom: 12,
    },
    technologies: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 12,
    },
    techBadge: {
        backgroundColor: COLORS.skillBg,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 8,
        marginRight: 8,
        marginBottom: 8,
    },
    techText: {
        color: COLORS.primaryLight,
        fontSize: SIZES.small,
        fontWeight: '500',
    },
    links: {
        flexDirection: 'row',
        borderTopWidth: 1,
        borderTopColor: 'rgba(255, 255, 255, 0.1)',
        paddingTop: 12,
    },
    linkButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        marginRight: 12,
    },
    demoButton: {
        backgroundColor: COLORS.primary + '30',
    },
    linkText: {
        color: COLORS.textPrimary,
        marginLeft: 8,
        fontSize: SIZES.font,
        fontWeight: '500',
    },
});

export default ProjectCard;
